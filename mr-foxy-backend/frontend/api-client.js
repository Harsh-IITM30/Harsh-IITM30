/* ==== MR FOXY live backend connector ====
   Inside claude.ai the page uses claude.use(); on the live website there is no such thing,
   so this provides the same db/user interface backed by the store's own Cloudflare Worker + D1. */
(function(){
 if(window.claude&&window.claude.use)return;              // running inside claude.ai: keep the built-in store
 if(!/^https?:$/.test(location.protocol))return;           // opened as a local file: no backend
 var API=(window.MF_API||'https://mrfoxyclmp-api.harsh885727.workers.dev').replace(/\/$/,'');
 var hex=function(){var a=new Uint8Array(16);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2)}).join('')};
 var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
 var ss=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}};
 var VIDK='mf_vid',vid=ls(VIDK);if(!/^[a-f0-9]{32}$/.test(vid||'')){vid=hex();ls(VIDK,vid)}
 var tok=function(){return ss('mf_tok')||ls('mf_tok')||''};
 function err(code,msg){var e=new Error(msg||code);e.code=code;return e}
 async function call(method,path,data){
  var h={'X-Visitor':vid};if(data!==undefined)h['Content-Type']='application/json';var t=tok();if(t)h.Authorization='Bearer '+t;
  var r;try{r=await fetch(API+path,{method:method,headers:h,body:data===undefined?undefined:JSON.stringify(data)})}catch(e){throw err('unavailable','Network error')}
  var j={};try{j=await r.json()}catch(e){}
  if(!r.ok){var c=(j.error&&j.error.code)||('http_'+r.status);if(r.status===401&&t){MF.signOut(true)}throw err(c==='unauthenticated'?'unauthenticated':c,(j.error&&j.error.message)||'')}
  return j}
 var enc=function(id){return encodeURIComponent(id)};
 var split=function(p){var i=p.indexOf('/');return [p.slice(0,i),p.slice(i+1)]};
 var snapDoc=function(data){return {exists:data!=null,data:function(){return data==null?undefined:data}}};
 var docsOf=function(list){return {docs:list.map(function(d){return {id:d.id,data:function(){return d.data}}}),size:list.length}};
 /* polling replaces the realtime listener; one request covers every collection */
 var subs={},since=0,timer=null,busy=false,again=false,reset=false,LIVE=null;
 async function poll(){if(!tok())return;if(busy){again=true;return}var cs=Object.keys(subs).filter(function(c){return subs[c].length});if(!cs.length)return;busy=true;var s0=reset?0:since;reset=false;
  try{var j=await call('GET','/api/admin/snapshot?since='+s0+'&colls='+cs.join(','));since=j.now;LIVE=j.live;
   Object.keys(j.colls||{}).forEach(function(c){(subs[c]||[]).forEach(function(s){try{s.cb(docsOf(j.colls[c]))}catch(e){console.error(e)}})});
   if(window.MF.onLive)window.MF.onLive(j.live)}
  catch(e){Object.keys(subs).forEach(function(c){(subs[c]||[]).forEach(function(s){s.er&&s.er(e)})})}
  busy=false;if(again){again=false;poll()}}
 function kick(){clearTimeout(kick.t);kick.t=setTimeout(poll,120)}
 async function refresh(){if(!tok()||!Object.keys(subs).length)return;for(var i=0;i<100&&busy;i++)await new Promise(function(r){setTimeout(r,40)});await poll()}
 function startPoll(){if(!timer)timer=setInterval(function(){if(!document.hidden)poll()},8000);kick()}
 var db={
  doc:function(path){var p=split(path);return {
   get:async function(){var j=await call('GET','/api/doc/'+p[0]+'/'+enc(p[1]));return snapDoc(j.data)},
   set:async function(data){await call('PUT','/api/doc/'+p[0]+'/'+enc(p[1]),{data:data});await refresh()},
   delete:async function(){await call('DELETE','/api/doc/'+p[0]+'/'+enc(p[1]));await refresh()}}},
  collection:function(c){return {
   get:async function(){var j=await call('GET','/api/coll/'+c);return docsOf(j.docs||[])},
   add:async function(data){var j=await call('POST','/api/coll/'+c,{data:data});await refresh();return {id:j.id}},
   onSnapshot:function(cb,er){(subs[c]=subs[c]||[]).push({cb:cb,er:er});reset=true;startPoll();return function(){subs[c]=(subs[c]||[]).filter(function(s){return s.cb!==cb})}}}}
 };
 var user={id:async function(){return vid},canEdit:async function(){return !!tok()},isOwner:async function(){return !!tok()},me:async function(){return tok()?{name:'Admin'}:null}};
 window.claude={live:true,use:async function(n){if(n==='db')return db;if(n==='user')return user;var e=err('not_available','Not available on this site');throw e}};
 window.MF={api:API,vid:vid,live:true,token:tok,call:call,
  login:async function(u,p,remember){var j=await call('POST','/api/login',{u:u,p:p});ss('mf_tok',j.token);if(remember)ls('mf_tok',j.token);return true},
  signOut:function(expired){ss('mf_tok',null);ls('mf_tok',null);subs={};clearInterval(timer);timer=null;since=0;reset=false;if(expired&&window.admSignOut){try{window.toast&&toast('Session expired. Please sign in again.')}catch(e){}admSignOut()}},
  analytics:function(f,t){return call('GET','/api/admin/analytics?from='+f+'&to='+t)},
  liveNow:function(){return LIVE},
  message:function(m){return call('POST','/api/message',m)}};
 /* visitor tracking: one session per tab, heartbeat while the page is open */
 var sid=ss('mf_sid');if(!/^[a-f0-9]{32}$/.test(sid||'')){sid=hex();ss('mf_sid',sid)}
 var lastPath=null;
 function hit(pv){if(tok())return;var path=(location.hash||'').split('?')[0]||('#'+(window.mfPathRoute?mfPathRoute():'home'));if(path==='#admin')return;var d={vid:vid,sid:sid,path:path,ref:document.referrer||'',pv:pv||path!==lastPath?1:0};lastPath=path;
  try{fetch(API+'/api/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),keepalive:true}).catch(function(){})}catch(e){}}
 addEventListener('hashchange',function(){hit(1)});
 setInterval(function(){if(!document.hidden)hit(0)},25000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)hit(0)});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){hit(1)});else hit(1);
})();
