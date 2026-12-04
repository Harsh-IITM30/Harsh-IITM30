/* EMBER & DUM — shared engine. Every page: <body data-page="...">. */
const BRAND = 'Ember & Dum';
const FRAMES = { spices: 95 }; // default 64 frames per clip
const frameCount = n => FRAMES[n] || 64;

const DISHES = [
  { id:'biryani', no:'01', title:'Chicken Dum <em>Biryani</em>', big:'Biryani', price:549,
    desc:'Saffron basmati and bone-in chicken, layered by hand and sealed under dough for ninety minutes.',
    story:'We still cook it the slow way. Raw marinated chicken goes in first, then par-boiled rice, fried shallots, mint and saffron milk. The lid is sealed with dough and the pot sits over coals until the steam has nowhere left to go.',
    ing:['Aged basmati','Kashmiri saffron','Bone-in chicken','Fried shallots','Fresh mint','Green cardamom','Star anise','Kewra water'], spice:3, time:90, serves:2, pairs:['makhani','lassi'] },
  { id:'makhani', no:'02', title:'Butter <em>Chicken</em>', big:'Makhani', price:489,
    desc:'Charred tikka folded into a slow tomato gravy, finished with cream and a knob of white butter.',
    story:'The chicken is charred in the tandoor before it ever meets the sauce. The gravy simmers for three hours with kasuri methi and a little honey, then gets its butter right before it leaves the pass.',
    ing:['Tandoor tikka','Vine tomatoes','Fresh cream','White butter','Kasuri methi','Kashmiri chilli','Cashew'], spice:2, time:180, serves:2, pairs:['naan','dal'] },
  { id:'tandoori', no:'03', title:'Tandoori <em>Chicken</em>', big:'Tandoori', price:459,
    desc:'Marinated overnight in hung curd and red chilli, roasted at 480° until the edges blister.',
    story:'Twenty-four hours in hung curd, mustard oil and Kashmiri chilli. Then a few minutes against the clay at 480°, where the fat drips onto the coals and the smoke does the rest.',
    ing:['Hung curd','Kashmiri chilli','Mustard oil','Lemon','Red onion','Chaat masala','Green chutney'], spice:4, time:24*60, serves:2, pairs:['naan','lassi'] },
  { id:'seekh', no:'04', title:'Lamb Seekh <em>Kebab</em>', big:'Seekh', price:519,
    desc:'Hand-minced lamb, green chilli and coriander, pressed onto steel skewers and kissed by charcoal.',
    story:'The lamb is minced twice by hand with fat from the same animal, then pressed around a steel skewer by feel, not by measure. It cooks in the time it takes to warm a naan.',
    ing:['Hand-minced lamb','Green chilli','Coriander','Ginger','Garlic','Lime','Onion rings'], spice:4, time:12, serves:2, pairs:['naan','dal'] },
  { id:'tikka', no:'05', title:'Paneer <em>Tikka</em>', big:'Tikka', price:399,
    desc:'Fresh paneer, peppers and onion in a smoky yogurt marinade, charred on the skewer.',
    story:'We make the paneer every morning so it stays soft inside when the outside chars. Peppers and onion go on the same skewer so they take on the same smoke.',
    ing:['House paneer','Bell peppers','Red onion','Hung curd','Ajwain','Chilli flakes','Lemon'], spice:3, time:15, serves:2, pairs:['dal','lassi'] },
  { id:'dal', no:'06', title:'Dal <em>Makhani</em>', big:'Dal', price:349,
    desc:'Black lentils simmered overnight over embers, finished with cream and white butter.',
    story:'The urad goes on the coals at closing time and is stirred by whoever is last out the door. By lunch the next day it has turned dark, thick and glossy. Nothing about it is quick.',
    ing:['Black urad','Kidney beans','Fresh cream','White butter','Ginger','Garlic','Tomato'], spice:1, time:12*60, serves:2, pairs:['naan','biryani'] },
  { id:'naan', no:'07', title:'Garlic Butter <em>Naan</em>', big:'Naan', price:99,
    desc:'Slapped against the tandoor wall, blistered in seconds, brushed with garlic and butter.',
    story:'The dough rests for four hours. Each naan is stretched by hand, pressed onto the hot clay wall and pulled out with a hook ninety seconds later, while it is still puffed.',
    ing:['Refined flour','Curd','Garlic','White butter','Coriander','Nigella seeds'], spice:0, time:2, serves:1, pairs:['makhani','dal'] },
  { id:'lassi', no:'08', title:'Mango <em>Lassi</em>', big:'Lassi', price:179,
    desc:'Alphonso mango churned with thick curd, saffron and crushed pistachio.',
    story:'Alphonso pulp, set curd from the morning, a pinch of saffron and a little cardamom. Thick enough that the pistachio sits on top.',
    ing:['Alphonso mango','Set curd','Saffron','Green cardamom','Pistachio'], spice:0, time:5, serves:1, pairs:['biryani','tandoori'] },
];
const dishById = id => DISHES.find(d => d.id === id);
const rupee = n => '₹' + n.toLocaleString('en-IN');

/* ---------- chrome: nav, menu, footer, curtain ---------- */
const NAV = [['menu.html','Menu','menu'],['kitchen.html','Kitchen','kitchen'],['spices.html','Spices','spices'],['story.html','Story','story'],['catering.html','Catering','catering'],['gallery.html','Gallery','gallery'],['locations.html','Visit','locations']];
function chrome(page){
  const links = NAV.map(([h,t,p]) => `<li><a href="${h}"${p===page?' aria-current="page"':''}>${t}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="curtain" aria-hidden="true"></div>
  <header class="nav"><a class="brand" href="index.html"><i></i>${BRAND}</a><ul>${links}</ul>
    <a class="btn solid" href="reservations.html">Reserve</a>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button></header>
  <nav class="mobile-menu" aria-label="Mobile">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="reservations.html" style="color:var(--gold)">Reserve a table</a></nav>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="footer"><div class="wrap">
    <div class="f-grid">
      <div><a class="brand" href="index.html"><i></i>${BRAND}</a><p style="margin-top:14px;max-width:34ch">Dum biryani, tandoor and slow-cooked curries. Cooked over coals since 1987.</p></div>
      <div><h4>Eat</h4><a href="menu.html">Menu</a><a href="dish.html?d=biryani">Signature biryani</a><a href="catering.html">Catering</a></div>
      <div><h4>Explore</h4><a href="kitchen.html">The kitchen</a><a href="spices.html">Spices</a><a href="story.html">Our story</a><a href="gallery.html">Gallery</a></div>
      <div><h4>Visit</h4><a href="locations.html">Locations &amp; hours</a><a href="reservations.html">Reservations</a><a href="tel:+910000000000">+91 00000 00000</a></div>
    </div>
    <div class="big display gold-grad" data-split>Come hungry.</div>
    <hr class="rule"><div class="f-base"><span>© ${new Date().getFullYear()} ${BRAND}. All rights reserved.</span><span>Open daily · 12 noon – 11:30 pm</span></div>
  </div></footer>`);
  const b = document.querySelector('.burger');
  b.addEventListener('click', () => { const o = document.documentElement.classList.toggle('menu-open'); b.setAttribute('aria-expanded', o); o ? lenis?.stop() : lenis?.start(); });
}

/* ---------- smooth scroll ---------- */
gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: .09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- frame sequence on a canvas ---------- */
class FrameSeq {
  constructor(canvas, name){
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.name = name;
    this.n = frameCount(name); this.imgs = []; this.frame = 0; this.loaded = 0; this.onprogress = null;
  }
  load(){
    if (this.p) return this.p;
    const jobs = [];
    for (let i = 0; i < this.n; i++){
      const im = new Image(); im.decoding = 'async';
      jobs.push(new Promise(r => { im.onload = im.onerror = () => { this.loaded++; this.onprogress?.(this.loaded / this.n); if (i <= this.frame) this.draw(); r(); }; }));
      im.src = `frames/${this.name}/f${String(i + 1).padStart(3, '0')}.webp`;
      this.imgs[i] = im;
    }
    return this.p = Promise.all(jobs);
  }
  set(p){ const f = Math.round(Math.min(1, Math.max(0, p)) * (this.n - 1)); if (f !== this.frame){ this.frame = f; this.draw(); } }
  best(){ for (let i = this.frame; i >= 0; i--){ const im = this.imgs[i]; if (im && im.complete && im.naturalWidth) return im; } return null; }
  draw(){
    const im = this.best(); if (!im) return;
    const c = this.c, dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)){ c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const iw = im.naturalWidth, ih = im.naturalHeight, cover = Math.max(w / iw, h / ih);
    // portrait screens: don't crop the dish away, cap the zoom
    const s = w / h >= 1 ? cover : Math.min(cover, (w / iw) * 1.75);
    const ctx = this.ctx; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#070605'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(im, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s);
  }
}
const seqs = [];
addEventListener('resize', () => seqs.forEach(s => s.draw()));
function lazyLoad(el, fn){ new IntersectionObserver((es, o) => { if (es[0].isIntersecting){ fn(); o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(el); }

/* caption windows inside pinned sections: data-at="in,out" in 0..1 progress */
function captions(root, p){
  root.querySelectorAll('[data-at]').forEach(el => {
    const [a, b] = el.dataset.at.split(',').map(Number), f = .07;
    let o = p < a ? 0 : p < a + f ? (p - a) / f : (b >= 1 || p < b - f) ? 1 : p < b ? (b - p) / f : 0;
    el.style.opacity = o; el.style.transform = `translateY(${(1 - o) * 30}px)`; el.style.visibility = o ? 'visible' : 'hidden';
  });
}

/* ---------- pinned/scrubbed sections, created in DOM order ---------- */
function film(sec){
  const canvas = document.createElement('canvas'); sec.prepend(canvas);
  const seq = new FrameSeq(canvas, sec.dataset.film); seqs.push(seq);
  if (sec.dataset.eager !== undefined) seq.load(); else lazyLoad(sec, () => seq.load());
  const len = parseFloat(sec.dataset.len || 1.6);
  captions(sec, 0);
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + innerHeight * len, pin: true, scrub: true,
    onUpdate: s => { seq.set(s.progress); captions(sec, s.progress); sec.dispatchEvent(new CustomEvent('progress', { detail: s.progress })); } });
  return seq;
}
function hscroll(sec){
  const row = sec.querySelector('.row');
  gsap.to(row, { x: () => -(row.scrollWidth - innerWidth), ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + (row.scrollWidth - innerWidth), pin: true, scrub: true, invalidateOnRefresh: true } });
}
function maskSec(sec){
  const t = sec.querySelector('.mask-text');
  gsap.fromTo(t, { scale: 2.6, backgroundPosition: '50% 0%' }, { scale: 1, backgroundPosition: '50% 100%', ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=150%', pin: true, scrub: true } });
}
function pan(sec){
  const img = sec.querySelector('img');
  const go = () => gsap.to(img, { x: () => -(img.offsetWidth - innerWidth), ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=180%', pin: true, scrub: true, invalidateOnRefresh: true } });
  img.complete ? go() : img.addEventListener('load', () => { go(); ScrollTrigger.refresh(); }, { once: true });
}

/* ---------- home: 8-dish showcase ---------- */
function showcase(sec){
  const N = DISHES.length, stage = sec.querySelector('.sc-stage');
  const list = DISHES.map(d => { const c = document.createElement('canvas'); stage.appendChild(c); const s = new FrameSeq(c, d.id); seqs.push(s); return s; });
  lazyLoad(sec, async () => { for (const s of list) await s.load(); });
  const meta = sec.querySelector('.sc-meta'), big = sec.querySelector('.sc-big'), dots = sec.querySelector('.sc-dots'), bar = sec.querySelector('.sc-progress i');
  dots.innerHTML = DISHES.map((d, i) => `<button data-i="${i}"><span>${d.big}</span><i></i></button>`).join('');
  let cur = -1, st;
  const show = i => {
    if (i === cur) return; cur = i; const d = DISHES[i];
    list.forEach((s, k) => s.c.classList.toggle('on', k === i));
    list[i].load(); list[i].draw();
    dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
    meta.innerHTML = `<div class="sc-no">${d.no}<sup>/ 0${N}</sup></div><h3 class="sc-name">${d.title}</h3><p class="sc-desc">${d.desc}</p>
      <div class="sc-price">${rupee(d.price)} <a class="link" href="dish.html?d=${d.id}">The dish →</a></div>`;
    big.innerHTML = [...d.big].map(ch => `<span class="ch">${ch}</span>`).join('');
    gsap.fromTo(big.children, { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: .035, duration: .8, ease: 'expo.out' });
    gsap.fromTo(meta.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .7, ease: 'power3.out' });
  };
  show(0);
  st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + innerHeight * N * 1.1, pin: true, scrub: true,
    onUpdate: s => { const x = s.progress * N, i = Math.min(N - 1, Math.floor(x)); show(i); list[i].set(Math.min(1, (x - i) / .85)); bar.style.transform = `scaleX(${s.progress})`; } });
  dots.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    const y = st.start + (st.end - st.start) * (+b.dataset.i + .05) / N; lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo(0, y); });
}

/* ---------- generic scroll reveals ---------- */
function splitWords(el){
  const out = [];
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3){ n.textContent.split(/(\s+)/).forEach(t => out.push(/^\s+$/.test(t) ? document.createTextNode(t) : t ? wrapW(document.createTextNode(t)) : null)); }
    else if (n.nodeName === 'BR') out.push(n); else out.push(wrapW(n));
  });
  el.textContent = ''; out.filter(Boolean).forEach(n => el.appendChild(n));
}
function wrapW(node){ const w = document.createElement('span'), i = document.createElement('span'); w.className = 'w'; i.appendChild(node); w.appendChild(i); return w; }
function reveals(){
  document.querySelectorAll('[data-split]').forEach(el => {
    splitWords(el);
    gsap.to(el.querySelectorAll('.w>span'), { y: 0, yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .06,
      scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  gsap.utils.toArray('[data-reveal]').forEach(el => gsap.to(el, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out', delay: +(el.dataset.delay || 0),
    scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.utils.toArray('[data-img]').forEach(el => {
    gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    gsap.to(el.querySelector('img'), { scale: 1, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  gsap.utils.toArray('[data-stagger]').forEach(el => gsap.to(el.children, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08,
    scrollTrigger: { trigger: el, start: 'top 85%' } }));
  gsap.utils.toArray('[data-parallax]').forEach(el => gsap.fromTo(el, { yPercent: -(+el.dataset.parallax) * 50 }, { yPercent: +el.dataset.parallax * 50, ease: 'none',
    scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.utils.toArray('[data-count]').forEach(el => { const o = { v: 0 }, to = +el.dataset.count, sfx = el.innerHTML.replace(/^[\d,]+/, '');
    gsap.to(o, { v: to, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => el.innerHTML = Math.round(o.v) + sfx }); });
  gsap.utils.toArray('.bar').forEach(el => gsap.to(el.querySelector('i'), { scaleX: +el.dataset.v, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.utils.toArray('.quote').forEach(q => { splitQuote(q); gsap.to(q.querySelectorAll('.qw'), { opacity: 1, stagger: .1, ease: 'none',
    scrollTrigger: { trigger: q, start: 'top 75%', end: 'bottom 40%', scrub: true } }); });
}
function splitQuote(q){ q.innerHTML = q.textContent.trim().split(/\s+/).map(w => `<span class="qw">${w}</span>`).join(' '); }

/* ---------- page transitions ---------- */
function transitions(){
  const cur = document.querySelector('.curtain');
  gsap.to(cur, { scaleY: 0, duration: .9, ease: 'expo.inOut', delay: .05 });
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(tel|mailto):/.test(a.protocol) || (url.pathname === location.pathname && url.search === location.search && url.hash)) return;
    e.preventDefault(); document.documentElement.classList.remove('menu-open');
    gsap.fromTo(cur, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: .6, ease: 'expo.inOut', onComplete: () => location.href = url.href });
  });
  addEventListener('pageshow', e => { if (e.persisted) gsap.set(cur, { scaleY: 0 }); });
}
function navAutoHide(){
  const nav = document.querySelector('.nav'); let last = 0;
  const on = y => { nav.classList.toggle('solid', y > 40); nav.classList.toggle('hide', y > last && y > 200); last = y; };
  lenis ? lenis.on('scroll', e => on(e.scroll)) : addEventListener('scroll', () => on(scrollY));
}

/* ---------- page-specific builders ---------- */
const PAGES = {
  home(){
    const pre = document.querySelector('.preloader'), num = pre?.querySelector('.count span');
    const heroSec = document.querySelector('[data-film="k5-open"]');
    heroSec.addEventListener('progress', e => gsap.set('.hero-title', { opacity: 1 - e.detail * 2.2, scale: 1 + e.detail * .25 }));
    return () => {
      const heroSeq = seqs.find(s => s.name === 'k5-open'); if (!pre) return;
      const shown = { v: 0 }; let done = false;
      const finish = () => { if (done) return; done = true; gsap.to(shown, { v: 100, duration: .4, onUpdate: () => num.textContent = Math.round(shown.v) });
        gsap.to(pre, { yPercent: -100, duration: 1.1, ease: 'expo.inOut', delay: .5, onComplete: () => pre.remove() }); lenis?.start(); };
      lenis?.stop();
      heroSeq.onprogress = p => { gsap.to(shown, { v: p * 100, duration: .3, onUpdate: () => num.textContent = Math.round(shown.v) }); if (p >= .6) finish(); };
      heroSeq.load(); setTimeout(finish, 7000);
    };
  },
  menu(){
    const MENU = [
      ['biryani','Biryani & Rice',[['Chicken Dum Biryani','Saffron basmati, bone-in chicken, sealed under dough',549,'biryani','Signature'],['Mutton Dum Biryani','Slow-cooked goat on the bone, kewra, fried shallots',649,'biryani'],['Subz Dum Biryani','Seasonal vegetables, paneer, mint and saffron',429,'biryani'],['Jeera Rice','Basmati tempered with cumin and ghee',199,'biryani']]],
      ['tandoor','From the Tandoor',[['Tandoori Chicken','Overnight hung-curd marinade, charred at 480°',459,'tandoori','Signature'],['Lamb Seekh Kebab','Hand-minced lamb, green chilli, charcoal',519,'seekh'],['Paneer Tikka','House paneer, peppers, smoky yogurt',399,'tikka'],['Malai Tikka','Chicken in cream cheese and cardamom',469,'tandoori'],['Tandoori Prawns','Ajwain, lemon, garlic',689,'tikka']]],
      ['curries','Curries',[['Butter Chicken','Charred tikka, tomato, cream, white butter',489,'makhani','Signature'],['Dal Makhani','Black lentils over embers all night',349,'dal'],['Rogan Josh','Kashmiri chilli, fennel, slow goat',589,'makhani'],['Kadai Paneer','Peppers, crushed coriander, tomato',379,'tikka']]],
      ['breads','Breads',[['Garlic Butter Naan','Blistered on the clay wall, brushed with garlic',99,'naan'],['Butter Naan','Plain, soft, buttered',79,'naan'],['Laccha Paratha','Flaky layered whole wheat',89,'naan'],['Tandoori Roti','Whole wheat, straight from the clay',49,'naan']]],
      ['drinks','Drinks & Dessert',[['Mango Lassi','Alphonso, set curd, saffron, pistachio',179,'lassi'],['Masala Chaas','Spiced buttermilk, roasted cumin',99,'lassi'],['Saffron Phirni','Ground rice pudding, kesar, served cold',189,'saffron-milk-1'],['Kesar Doodh','Warm saffron milk, cardamom',149,'saffron-milk-2']]],
    ];
    const ids = { 'Chicken Dum Biryani':'biryani','Butter Chicken':'makhani','Tandoori Chicken':'tandoori','Lamb Seekh Kebab':'seekh','Paneer Tikka':'tikka','Dal Makhani':'dal','Garlic Butter Naan':'naan','Mango Lassi':'lassi' };
    document.querySelector('.tabs .wrap').innerHTML = MENU.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('');
    document.querySelector('#menu-list').innerHTML = MENU.map(([k, t, items]) => `<section class="menu-cat" id="${k}"><h2 class="h2" data-split>${t}</h2><div data-stagger>${
      items.map(([n, d, p, img, tag], i) => { const id = ids[n], tagH = tag ? `<span class="tag">${tag}</span>` : '';
        return `<${id ? `a href="dish.html?d=${id}"` : 'div'} class="m-row" data-src="img/${img}.webp"><span class="i">${String(i + 1).padStart(2, '0')}</span><div><h3>${n}${tagH}</h3><p>${d}</p></div><span class="p">${rupee(p)}</span></${id ? 'a' : 'div'}>`; }).join('')
    }</div></section>`).join('');
    // scroll-linked tab highlight
    const tabs = [...document.querySelectorAll('.tabs a')];
    MENU.forEach(([k], i) => ScrollTrigger.create({ trigger: '#' + k, start: 'top 40%', end: 'bottom 40%', onToggle: s => s.isActive && tabs.forEach((t, j) => t.classList.toggle('on', i === j)) }));
    document.querySelector('.tabs').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); lenis ? lenis.scrollTo(a.getAttribute('href'), { offset: -110 }) : document.querySelector(a.getAttribute('href')).scrollIntoView(); });
    cursorImage(document.querySelectorAll('.m-row'));
  },
  dish(){
    const d = dishById(new URLSearchParams(location.search).get('d')) || DISHES[0];
    const next = DISHES[(DISHES.indexOf(d) + 1) % DISHES.length];
    document.title = `${d.title.replace(/<[^>]+>/g, '')} — ${BRAND}`;
    const spice = ['None', 'Gentle', 'Mild', 'Medium', 'Hot', 'Fiery'][d.spice];
    const time = d.time >= 60 ? (d.time >= 120 && d.time % 60 === 0 ? d.time / 60 + ' hrs' : d.time + ' min') : d.time + ' min';
    document.querySelector('main').innerHTML = `
      <section class="film" data-film="${d.id}" data-len="2.2" data-eager>
        <div class="vignette"></div>
        <div class="overlay">
          <div data-at="-1,.3" style="margin-bottom:auto;padding-top:4vh"><span class="eyebrow">No. ${d.no} · ${rupee(d.price)}</span><h1 class="h1" style="margin-top:16px">${d.title}</h1></div>
          <p class="lede" data-at=".35,.7" style="margin:0 0 auto auto;text-align:right">${d.desc}</p>
          <div class="display gold-grad" data-at=".6,1" style="font-size:clamp(90px,18vw,300px);text-align:center">${d.big}</div>
        </div><div class="scroll-hint">Scroll</div>
      </section>
      <section class="section"><div class="wrap grid-2">
        <div><span class="eyebrow" data-reveal>The story</span><h2 class="h2" style="margin-top:20px" data-split>How we make <em>${d.big.toLowerCase()}</em>.</h2></div>
        <p class="lede" data-reveal>${d.story}</p>
      </div></section>
      <section class="section" style="padding-top:0"><div class="wrap">
        <span class="eyebrow" data-reveal>What goes in</span>
        <div class="ingredients">${d.ing.map(x => `<span class="chip">${x}</span>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="wrap grid-2">
        <div class="img-frame" data-img style="aspect-ratio:16/10"><img src="img/${d.id}.webp" alt="${d.big}" loading="lazy"></div>
        <div class="bars">
          <div class="bar" data-v="${d.spice / 5 || .02}"><label>Heat <b>${spice}</b></label><div class="t"><i></i></div></div>
          <div class="bar" data-v="${Math.min(1, Math.log10(d.time + 1) / 3.2)}"><label>Time to make <b>${time}</b></label><div class="t"><i></i></div></div>
          <div class="bar" data-v="${d.serves / 4}"><label>Serves <b>${d.serves}</b></label><div class="t"><i></i></div></div>
          <a class="btn solid" href="reservations.html" style="justify-self:start">Book a table <span class="arr">→</span></a>
        </div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="wrap">
        <h2 class="h2" data-split style="margin-bottom:40px">Pairs <em>well</em> with</h2>
        <div class="cards-3">${d.pairs.map(id => { const p = dishById(id); return `<a class="dcard" href="dish.html?d=${p.id}"><div class="img-frame" data-img><img src="img/${p.id}.webp" alt="" loading="lazy"></div><div class="row"><h3 class="h3">${p.title}</h3><span>${rupee(p.price)}</span></div></a>`; }).join('')}</div>
      </div></section>
      <a class="next-dish" href="dish.html?d=${next.id}"><span class="eyebrow">Next dish · ${next.no}</span><div class="display gold-grad">${next.big}</div></a>`;
    // ingredients drift in from scattered positions, like the explosion in reverse
    return () => gsap.from('.chip', { x: () => gsap.utils.random(-300, 300), y: () => gsap.utils.random(-160, 160), rotate: () => gsap.utils.random(-30, 30), opacity: 0,
      duration: 1.4, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.ingredients', start: 'top 85%' } });
  },
  kitchen(){
    const sec = document.querySelector('[data-film="k-tandoor"]'), t = sec.querySelector('.temp span');
    sec.addEventListener('progress', e => t.textContent = Math.round(Math.min(1, e.detail / .8) * 480));
  },
  spices(){
    const SP = [['green-cardamom','Green Cardamom','हरी इलायची','Cracked into the rice water and the marinade'],['black-cardamom','Black Cardamom','बड़ी इलायची','Smoky, camphor-like; for the dal and the goat'],['cloves','Cloves','लौंग','Bloomed in ghee before anything else goes in'],['cinnamon','Cinnamon','दालचीनी','Cassia bark, broken by hand'],['star-anise','Star Anise','चक्र फूल','One per pot. More is a mistake'],['bay','Bay Leaf','तेज पत्ता','Indian cassia leaf, not the Mediterranean one'],['saffron','Saffron','केसर','Kashmiri, soaked in warm milk overnight'],['mace','Mace','जावित्री','The lace around nutmeg; floral and warm'],['pepper','Black Pepper','काली मिर्च','Tellicherry, cracked coarse'],['cumin','Cumin','जीरा','Dry-roasted until it crackles'],['kewra','Kewra','केवड़ा','Screwpine flower, a few drops before sealing']];
    const imgs = document.querySelector('.spice-sticky'), list = document.querySelector('.spice-rows'), cap = imgs.querySelector('.cap');
    imgs.insertAdjacentHTML('afterbegin', SP.map(([k, n], i) => `<img src="img/sp-${k}.webp" alt="${n}" ${i ? 'loading="lazy"' : 'class="on"'}>`).join(''));
    list.innerHTML = SP.map(([k, n, h, d], i) => `<div class="sp${i ? '' : ' on'}" tabindex="0" data-i="${i}"><span class="i">${String(i + 1).padStart(2, '0')}</span><div><h3>${n}</h3><p>${d}</p></div><span class="deva">${h}</span></div>`).join('');
    const pics = [...imgs.querySelectorAll('img')], rows = [...list.children];
    const act = i => { pics.forEach((p, k) => p.classList.toggle('on', k === i)); rows.forEach((r, k) => r.classList.toggle('on', k === i)); cap.textContent = `${String(i + 1).padStart(2, '0')} / 11 · ${SP[i][1]}`; };
    act(0);
    rows.forEach((r, i) => { r.addEventListener('mouseenter', () => act(i)); r.addEventListener('focus', () => act(i));
      ScrollTrigger.create({ trigger: r, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && act(i) }); });
  },
  gallery(){
    const G = ['biryani','feast','naan-hand-1','interior-1','saffron-milk-1','chillies','makhani','pass','k4','tandoori','table','sp-heap','interior-2','naan-hand-2','dal','storefront','k6','saffron-milk-2','seekh','lassi','marinate-rustic'];
    const cols = [[], [], []]; G.forEach((g, i) => cols[i % 3].push(g));
    const el = document.querySelector('.gal');
    el.innerHTML = cols.map((c, i) => `<div class="col" data-speed="${[.1, -.12, .18][i]}">${c.map(g => `<button data-reveal><img src="img/${g}.webp" alt="" loading="lazy"></button>`).join('')}</div>`).join('');
    el.querySelectorAll('.col').forEach(c => gsap.to(c, { yPercent: -c.dataset.speed * 40, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
    const lb = document.querySelector('.lightbox'), lbi = lb.querySelector('img');
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; lbi.src = b.querySelector('img').src; lb.classList.add('on'); lenis?.stop(); });
    const close = () => { lb.classList.remove('on'); lenis?.start(); };
    lb.addEventListener('click', close); addEventListener('keydown', e => e.key === 'Escape' && close());
  },
  reservations(){
    gsap.fromTo('.res-bg img', { filter: 'brightness(.25) saturate(.6)' }, { filter: 'brightness(1) saturate(1)', ease: 'none',
      scrollTrigger: { trigger: '.res-bg', start: 'top top', end: 'bottom top', scrub: true } });
    const f = document.querySelector('#res-form'), steps = [...f.querySelectorAll('.fstep')], ind = [...f.querySelectorAll('.steps-ind i')];
    const d = f.querySelector('[name=date]'); d.min = new Date().toISOString().slice(0, 10);
    const go = i => { steps.forEach((s, k) => s.classList.toggle('on', k === i)); ind.forEach((s, k) => s.classList.toggle('on', k <= i)); };
    f.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; const i = +b.dataset.go;
      if (i > steps.findIndex(s => s.classList.contains('on')) && ![...steps.find(s => s.classList.contains('on')).querySelectorAll('input,select')].every(x => x.reportValidity())) return;
      if (i === 2){ const v = n => f.querySelector(`[name=${n}]`).value; f.querySelector('.summary').innerHTML = `${v('guests')} guests · ${new Date(v('date')).toDateString()} · ${v('time')}<br>${v('name')} · ${v('phone')}`; }
      go(i); });
  },
};
function cursorImage(rows){
  const box = document.createElement('div'); box.className = 'cursor-img'; box.innerHTML = '<img alt="">'; document.body.appendChild(box);
  const img = box.querySelector('img'), xTo = gsap.quickTo(box, 'x', { duration: .5, ease: 'power3' }), yTo = gsap.quickTo(box, 'y', { duration: .5, ease: 'power3' });
  addEventListener('mousemove', e => { xTo(e.clientX + 40); yTo(e.clientY); });
  rows.forEach(r => { r.addEventListener('mouseenter', () => { img.src = r.dataset.src; box.classList.add('on'); }); r.addEventListener('mouseleave', () => box.classList.remove('on')); });
}
function forms(){
  // shortcut: front-end only, nothing is sent anywhere; wire to a backend or form service before launch
  document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.classList.add('sent'); ScrollTrigger.refresh(); }));
}

/* ---------- boot ---------- */
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  chrome(page);
  const after = PAGES[page]?.();
  document.querySelectorAll('[data-film],[data-hscroll],[data-showcase],[data-mask-sec],[data-pan]').forEach(sec => {
    if (sec.dataset.film) film(sec); else if (sec.hasAttribute('data-hscroll')) hscroll(sec);
    else if (sec.hasAttribute('data-showcase')) showcase(sec); else if (sec.hasAttribute('data-mask-sec')) maskSec(sec); else pan(sec);
  });
  reveals(); forms(); transitions(); navAutoHide();
  after?.();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
});
