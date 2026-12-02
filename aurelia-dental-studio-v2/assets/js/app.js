/* Aurelia Dental Studio — site script */
{
/* ============ CONFIG (editable in Admin › Settings) ============ */
const DEFAULT_CFG={
  phoneDisplay:"+91 98765 43210", tel:"+919876543210", whatsapp:"919876543210",
  waMessage:"Hello Aurelia Dental Studio, I would like to book a consultation.",
  email:"hello@aureliadental.in",
  address:"123 Wellness Street, New Delhi, 110001",
  mapsQuery:"Aurelia Dental Studio",
  hours:"Monday – Saturday|9:00 AM – 8:00 PM\nSunday|Closed",
  closedDays:"0",
  emergency:"+91 98765 43210",
  googleRating:"", googleCount:"", googleUrl:"",
  instagram:"", facebook:"", youtube:"", linkedin:""
};
const PH_KEYS=["phoneDisplay","tel","whatsapp","email","address","emergency","hours"];
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
let CFG=Object.assign({},DEFAULT_CFG,store.get("aur_cfg",{}));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isPh=k=>PH_KEYS.includes(k)&&CFG[k]===DEFAULT_CFG[k];
const P=k=>isPh(k)?`<span class="ph" title="Sample detail from the design — replace in Admin › Settings">${esc(CFG[k])}</span>`:esc(CFG[k]);
const telHref=()=>"tel:"+CFG.tel.replace(/[^\d+]/g,"");
const waHref=()=>"https://wa.me/"+CFG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(CFG.waMessage);
const dirHref=()=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CFG.mapsQuery);
const hoursRows=()=>CFG.hours.split("\n").filter(Boolean).map(l=>l.split("|"));
const closed=()=>CFG.closedDays.split(",").map(s=>parseInt(s,10)).filter(n=>!isNaN(n));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const MPA=!!document.body.dataset.route;const BASE=MPA?(document.body.dataset.base||""):"";const FILE=location.protocol==="file:";
function rel(p){if(!MPA)return p;let u=BASE+p.replace(/^\//,"");if(!u||u.startsWith("?"))u="./"+u;if(FILE)u=u.replace(/\/(\?|$)/,"/index.html$1");return u}
const FIXED={home:"/",about:"/about/",team:"/team/",treatments:"/treatments/",gallery:"/smile-gallery/",reviews:"/reviews/",book:"/book-appointment/",blog:"/blog/",contact:"/contact/",admin:"/admin/",technology:"/technology/",tour:"/clinic-tour/",careers:"/careers/","new-patients":"/new-patients/",fees:"/fees/",emergency:"/emergency/",aftercare:"/aftercare/",faq:"/faqs/","smile-assessment":"/smile-assessment/",sitemap:"/sitemap/",privacy:"/privacy-policy/",terms:"/terms-and-conditions/",cookies:"/cookie-policy/",accessibility:"/accessibility/"};
function pathFor(r){if(FIXED[r])return FIXED[r];
  if(r.startsWith("t-"))return "/treatments/"+r.slice(2)+"/";
  if(r.startsWith("treatments-"))return "/treatments/categories/"+r.slice(11)+"/";
  if(r.startsWith("category-"))return "/treatments/categories/"+r.slice(9)+"/";
  if(r.startsWith("team-"))return "/team/"+r.slice(5)+"/";
  if(r.startsWith("case-"))return "/smile-gallery/"+r+"/";
  if(r.startsWith("post-"))return "/blog/"+r.slice(5)+"/";
  if(r.startsWith("book-with-"))return "/book-appointment/?dentist="+encodeURIComponent(r.slice(10));
  if(r.startsWith("book-"))return "/book-appointment/?treatment="+encodeURIComponent(r.slice(5));
  return "/"+r+"/"}
function fixLinks(root){if(!MPA||!root||!root.querySelectorAll)return;root.querySelectorAll('a[href^="#"]').forEach(a=>{const r=a.getAttribute("href").slice(1);if(r)a.setAttribute("href",rel(pathFor(r)))})}
if(MPA)new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fixLinks(n.parentNode||n)}))).observe(document.documentElement,{childList:true,subtree:true});
function currentRoute(){if(!MPA)return decodeURIComponent(location.hash.slice(1))||"home";const r=document.body.dataset.route;if(r==="book"){const q=new URLSearchParams(location.search);if(q.get("dentist"))return "book-with-"+q.get("dentist");if(q.get("treatment"))return "book-"+q.get("treatment")}return r}

/* ============ ICONS ============ */
const TOOTH="M7 3c-2.5 0-4 2-4 4.5 0 2 .8 3.4 1.3 5.2.5 2 .7 4.3 1.2 6.3.3 1.2.8 2 1.6 2 1 0 1.3-1 1.6-2.6.3-1.6.6-3.4 1.6-3.4h1.4c1 0 1.3 1.8 1.6 3.4.3 1.6.6 2.6 1.6 2.6.8 0 1.3-.8 1.6-2 .5-2 .7-4.3 1.2-6.3.5-1.8 1.3-3.2 1.3-5.2C21 5 19.5 3 17 3c-1.8 0-2.8 1-5 1S8.8 3 7 3z";
const ICONS={
tooth:TOOTH,
spark:"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
veneer:'<path d="M8 4c-2 0-3 1.6-3 3.6 0 4 1.4 12.4 3.2 12.4 1.3 0 1.4-4 2.8-4s1.5 4 2.8 4C15.6 20 17 11.6 17 7.6 17 5.6 16 4 14 4c-1.2 0-1.6.6-3 .6S9.2 4 8 4z"/><path d="M18.5 6.5c1 .7 1.5 1.9 1.5 3.3"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M7.5 13.5c1.2 2 2.8 3 4.5 3s3.3-1 4.5-3M9 9.5h.01M15 9.5h.01"/>',
implant:'<path d="M7 3.5h10l-1 4H8z"/><path d="M9 7.5h6M9.5 10h5M10 12.5h4M10.5 15h3M11 17.5h2l-1 3z"/>',
crown:"M4 18h16M5 18L3.5 8l5 4L12 5l3.5 7 5-4L19 18",
bridge:"M3 15c3-5 15-5 18 0M3 15v4M21 15v4M8 12v7M12 11v8M16 12v7",
denture:'<path d="M4 9c0 5 3.6 9 8 9s8-4 8-9"/><path d="M6.5 10.5v2M9 11v3M12 11.2v3.3M15 11v3M17.5 10.5v2"/>',
aligner:'<path d="M4 8c0 6 3.5 10 8 10s8-4 8-10"/><path d="M6.5 8.5c0 4.5 2.4 7.3 5.5 7.3s5.5-2.8 5.5-7.3"/>',
braces:'<rect x="3" y="9" width="4" height="6" rx="1"/><rect x="10" y="9" width="4" height="6" rx="1"/><rect x="17" y="9" width="4" height="6" rx="1"/><path d="M2 12h1M7 12h3M14 12h3M21 12h1"/>',
mirror:'<circle cx="15" cy="8" r="4.5"/><path d="M11.8 11.2L4 19"/>',
fill:`<path d="${TOOTH}"/><circle cx="12" cy="9" r="2"/>`,
drop:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
root:`<path d="${TOOTH}"/><path d="M9.2 9v7M14.8 9v7"/>`,
gum:'<path d="M3 10c3-2 15-2 18 0"/><path d="M6 10.5c0 4 1 7 2 7s1.2-3 2-5M14 12.5c.8 2 1 5 2 5s2-3 2-7"/>',
child:'<circle cx="12" cy="8" r="4"/><path d="M10.5 7.8h.01M13.5 7.8h.01M10.8 9.6c.7.6 1.7.6 2.4 0M7 21c.6-3.5 2.6-5.5 5-5.5s4.4 2 5 5.5"/>',
extract:'<path d="M8 9c-2 0-3 1.4-3 3.2 0 3.2 1.3 8.8 2.8 8.8 1.1 0 1.2-3 2.2-3h4c1 0 1.1 3 2.2 3 1.5 0 2.8-5.6 2.8-8.8C19 10.4 18 9 16 9c-1.3 0-2 .7-4 .7S9.3 9 8 9z"/><path d="M12 6V1.5M9.8 3.7L12 1.5l2.2 2.2"/>',
shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
heart:"M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z",
user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c.6-4 3.4-6.5 7-6.5s6.4 2.5 7 6.5"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
phone:"M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z",
wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
star:"M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z",
arrow:"M4 12h15M14 7l5 5-5 5",
back:"M20 12H5M10 7l-5 5 5 5",
chev:"M6 9l6 6 6-6",
left:"M15 6l-6 6 6 6",right:"M9 6l6 6-6 6",
lr:"M9 7l-5 5 5 5M15 7l5 5-5 5",
menu:"M4 7h16M4 12h16M4 17h10",
close:"M6 6l12 12M18 6L6 18",
plus:"M12 5v14M5 12h14",
check:"M5 12.5l4.5 4.5L19 7",
search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
award:'<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4L7 21l5-2.5 5 2.5-1.6-7.6"/>',
sofa:'<path d="M4 11V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M3 11a1.5 1.5 0 0 1 3 0v2h12v-2a1.5 1.5 0 0 1 3 0v6H3z"/><path d="M5 17v2M19 17v2"/>',
plan:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
expand:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
alert:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.01"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
inbox:'<path d="M4 13l2.5-8h11L20 13v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
image:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3 3-2.5 4 3.5"/>',
pen:"M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
cog:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
logout:"M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10",
ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
fb:"M14 21v-7h2.5l.5-3H14V9.2c0-.9.3-1.5 1.6-1.5H17V5.1A20 20 0 0 0 14.8 5C12.6 5 11 6.4 11 8.9V11H8.5v3H11v7",
yt:'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.5v5l4-2.5z"/>',
li:'<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M8 10.5V16M8 7.8v.01M11.5 16v-3.2c0-1.5.9-2.3 2-2.3s2 .8 2 2.3V16M11.5 10.5V16"/>',
google:'<path d="M20 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.5a3.9 3.9 0 0 1-1.7 2.5v2h2.7c1.6-1.4 2.5-3.6 2.5-6.1z"/><path d="M12 20.5c2.3 0 4.2-.8 5.5-2.1l-2.7-2a5 5 0 0 1-7.5-2.7H4.5v2.1A8.5 8.5 0 0 0 12 20.5zM7.3 13.7a5 5 0 0 1 0-3.4V8.2H4.5a8.5 8.5 0 0 0 0 7.6zM12 6.9c1.3 0 2.5.4 3.4 1.3l2.5-2.5A8.5 8.5 0 0 0 4.5 8.2l2.8 2.1A5 5 0 0 1 12 6.9z"/>'
};
const ic=(n,c="")=>{const p=ICONS[n]||"";return `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${p.startsWith("<")?p:`<path d="${p}"/>`}</svg>`};
const starRow=(n=5,off=false)=>`<div class="stars${off?" off":""}" aria-hidden="true">${ic("star").repeat(n)}</div>`;

/* ============ DATA ============ */
const CATS=[
 {k:"cosmetic",n:"Cosmetic Dentistry",d:"Refine colour, shape and harmony."},
 {k:"restorative",n:"Restorative Dentistry",d:"Rebuild strength, function and form."},
 {k:"orthodontics",n:"Orthodontics",d:"Straighter teeth, balanced bites."},
 {k:"general",n:"General Dentistry",d:"Prevention and everyday care."},
 {k:"specialized",n:"Specialized Dentistry",d:"Focused care for specific needs."}
];
const T=[
{s:"teeth-whitening",n:"Teeth Whitening",c:"cosmetic",ic:"spark",d:"Professional whitening to lift stains and brighten your natural shade, supervised by your dentist.",
intro:"Professional teeth whitening uses dentist-supervised bleaching gels to lighten the natural colour of your teeth. Before any whitening, we check that your teeth and gums are healthy and talk through the shade change that is realistic for you.",
ben:["Brightens teeth stained by coffee, tea, wine or ageing","Supervised by a dentist, with gel strength matched to you","In-clinic and take-home options","Non-invasive: no drilling or removal of tooth structure"],
who:["Adults with healthy teeth and gums","People with surface staining or naturally darker shades","Anyone wanting a brighter smile before an event"],
prob:["Surface and age-related staining","Uneven or dull tooth colour","Discolouration from food, drink or tobacco"],
steps:[["Assessment","An examination and shade record; any decay or gum problems are treated first."],["Preparation","Your gums are protected, and custom trays are made if you choose take-home whitening."],["Whitening","Gel is applied in the clinic, or at home following your dentist's instructions."],["Review","We compare your new shade and advise on keeping it."]],
after:["Temporary sensitivity is common; a sensitivity toothpaste can help","Limit strongly coloured food and drink for the first few days","Crowns, veneers and fillings do not change colour"],
faq:[["How long does teeth whitening take?","In-clinic whitening is usually completed in a single visit of around one to two hours. Take-home whitening typically runs over one to two weeks. Your dentist will recommend the approach that suits you."],["Is whitening permanent?","No. Results fade gradually depending on diet and habits; occasional top-ups can maintain the shade."]],
rel:["dental-veneers","cosmetic-bonding","professional-cleaning"],g:"whitening"},
{s:"dental-veneers",n:"Dental Veneers",c:"cosmetic",ic:"veneer",d:"Thin, custom-made shells that refine the shape, colour and alignment of front teeth.",
intro:"Veneers are thin, custom-made shells — usually porcelain or composite — bonded to the front surface of teeth. They can change the shape, colour, length and apparent alignment of teeth to create a more balanced smile.",
ben:["Reshape chipped, worn or uneven teeth","Stain-resistant porcelain options","Designed to suit your facial features","Can close small gaps"],
who:["Adults with healthy gums and sufficient enamel","People with chipped, worn or discoloured front teeth","Those wanting a longer-lasting cosmetic change"],
prob:["Chips and worn edges","Small gaps between teeth","Discolouration that whitening cannot lift"],
steps:[["Smile design","We discuss goals, take photographs and scans, and plan proportions."],["Preparation","A thin layer of enamel may be removed so the veneer sits naturally."],["Fabrication","Your veneers are crafted; temporaries may be fitted meanwhile."],["Bonding","Veneers are checked, adjusted and bonded in place."]],
after:["Avoid biting very hard objects such as ice or pens","A night guard may be advised if you grind your teeth","Keep regular checkups and hygiene visits"],
faq:[["Are veneers reversible?","Porcelain veneers usually require some enamel removal, so they are generally considered irreversible. Your dentist will explain the options for your teeth."],["How long do veneers last?","Lifespan varies with materials, habits and care. Your dentist will give guidance based on your situation."]],
rel:["smile-makeover","teeth-whitening","cosmetic-bonding"],g:"veneers"},
{s:"smile-makeover",n:"Smile Makeovers",c:"cosmetic",ic:"smile",d:"A personalised plan combining treatments to transform the overall look of your smile.",
intro:"A smile makeover is a tailored treatment plan that may combine whitening, veneers, bonding, orthodontics or restorative work. It starts with understanding what you would like to change and ends with a result designed around your face and your oral health.",
ben:["One coordinated plan instead of piecemeal treatments","Digital planning so you can preview proposed changes","Addresses health and appearance together","Phased options to suit your timeline"],
who:["Adults wanting to change several aspects of their smile","People with a mix of cosmetic and functional concerns","Anyone preparing for a significant life event"],
prob:["Uneven colour, shape or size of teeth","Gaps, crowding or worn teeth","Missing or heavily restored teeth"],
steps:[["Consultation","An in-depth conversation about goals, plus examination, photographs and scans."],["Design","A treatment sequence and, where suitable, a digital preview."],["Treatment","Each phase is carried out in order, from health to aesthetics."],["Refinement","Final adjustments and a maintenance plan."]],
after:["Follow the specific aftercare for each treatment included","Maintain hygiene visits to protect your results","Report any changes in bite or comfort promptly"],
faq:[["How long does a smile makeover take?","It depends on the treatments included — from a few weeks to many months if orthodontics or implants are part of the plan."],["Can I see the result before starting?","Where suitable, we use digital smile design or trial mock-ups so you can review proposed changes."]],
rel:["dental-veneers","clear-aligners","teeth-whitening"],g:"makeover"},
{s:"cosmetic-bonding",n:"Cosmetic Bonding",c:"cosmetic",ic:"tooth",d:"Tooth-coloured composite sculpted to repair chips and gaps, often in a single visit.",
intro:"Cosmetic bonding uses tooth-coloured composite resin, sculpted and hardened directly on the tooth. It is a conservative way to repair chips, close small gaps and improve shape, usually with little or no removal of enamel.",
ben:["Often completed in one appointment","Minimal or no enamel removal","Colour-matched to your natural teeth","Repairable if chipped"],
who:["People with minor chips, gaps or uneven edges","Those wanting a conservative cosmetic option","Patients not ready for veneers"],
prob:["Small chips and cracks","Minor gaps","Uneven tooth length or shape"],
steps:[["Shade matching","We select composite shades to blend with your teeth."],["Preparation","The surface is gently roughened and conditioned."],["Sculpting","Composite is layered, shaped and set with a curing light."],["Polishing","The tooth is refined and polished to a natural lustre."]],
after:["Composite can stain over time; limit strongly coloured drinks","Avoid biting nails or hard objects","Polishing at hygiene visits keeps the finish bright"],
faq:[["Does bonding hurt?","Bonding usually needs little or no anaesthetic, though this depends on the repair."],["How does bonding compare with veneers?","Bonding is more conservative and usually quicker; porcelain veneers are generally more stain-resistant. Your dentist can explain the trade-offs."]],
rel:["dental-veneers","teeth-whitening","fillings"],g:"veneers"},
{s:"dental-implants",n:"Dental Implants",c:"restorative",ic:"implant",d:"A permanent foundation for replacement teeth that look, feel and function naturally.",
intro:"A dental implant is a small titanium or zirconia post placed in the jawbone to replace the root of a missing tooth. Once healed, it supports a crown, bridge or denture. Suitability depends on your general health and bone, which we assess carefully before recommending treatment.",
ben:["Replaces missing teeth without altering neighbouring teeth","Helps maintain jawbone where the tooth was lost","Fixed, stable replacement teeth","Options from single teeth to full arches"],
who:["Adults missing one or more teeth","People with adequate bone, or who are suitable for bone grafting","Patients with healthy gums who can maintain good hygiene"],
prob:["Missing teeth","Loose or uncomfortable dentures","Difficulty chewing"],
steps:[["Assessment & 3D imaging","Examination and a scan to assess bone and plan placement."],["Implant placement","The implant is placed under local anaesthetic."],["Healing","The implant integrates with the bone over a period of months."],["Restoration","A custom crown, bridge or denture is attached."]],
after:["Follow post-surgical instructions on diet and cleaning","Some swelling and discomfort is normal for a few days","Clean around implants daily and keep regular reviews"],
faq:[["Do you provide dental implants?","Yes. Implant treatment is planned after a consultation, examination and imaging to confirm it is suitable for you."],["Is implant treatment painful?","Placement is done under local anaesthetic. Some soreness afterwards is normal and is usually managed with standard pain relief — your dentist will advise."]],
rel:["crowns","bridges","dentures"],g:"implants"},
{s:"crowns",n:"Crowns",c:"restorative",ic:"crown",d:"Custom caps that restore strength and shape to damaged or heavily filled teeth.",
intro:"A crown covers the visible part of a tooth to restore its shape, strength and appearance. Crowns are commonly used after root canal treatment, for cracked teeth or to replace large fillings.",
ben:["Protects weakened or cracked teeth","Restores natural shape and bite","Ceramic options matched to your shade","Can top a dental implant"],
who:["Teeth with large fillings or fractures","Teeth after root canal treatment","Badly worn or misshapen teeth"],
prob:["Cracked or broken teeth","Large, failing fillings","Severe wear"],
steps:[["Examination","We assess the tooth and discuss material options."],["Preparation","The tooth is shaped and a digital scan or impression taken."],["Temporary","A temporary crown protects the tooth while yours is made."],["Fitting","The permanent crown is checked and cemented."]],
after:["Mild sensitivity may occur initially","Clean carefully at the gumline","Avoid very hard foods on new crowns"],
faq:[["How long does a crown take?","Usually two appointments; some crowns can be made the same day depending on the case and technology available."],["Will the crown look natural?","Ceramic crowns are matched to the shade and shape of your surrounding teeth."]],
rel:["root-canal","dental-implants","bridges"],g:"restorative"},
{s:"bridges",n:"Bridges",c:"restorative",ic:"bridge",d:"Fixed replacement teeth anchored to neighbouring teeth or implants.",
intro:"A bridge replaces one or more missing teeth by joining an artificial tooth to crowns on the teeth — or implants — on either side of the gap.",
ben:["Fixed in place — no removing at night","Restores chewing and speech","Prevents neighbouring teeth drifting","Usually completed within a few weeks"],
who:["People missing one or a few adjacent teeth","Those with strong neighbouring teeth or implants","Patients who prefer a fixed option"],
prob:["Gaps from missing teeth","Shifting teeth","Uneven bite"],
steps:[["Planning","Examination and discussion of bridge or implant options."],["Preparation","Supporting teeth are shaped and scanned."],["Temporary bridge","A temporary protects the area while the bridge is made."],["Fitting","The bridge is adjusted and cemented."]],
after:["Clean under the bridge daily with floss threaders or interdental brushes","Keep regular hygiene visits","Report any looseness promptly"],
faq:[["Bridge or implant — which is better?","It depends on the health of neighbouring teeth, your bone and your preferences. Your dentist will explain the pros and cons of each."],["Is a bridge permanent?","Bridges are fixed, but like all restorations they may eventually need replacement."]],
rel:["dental-implants","crowns","dentures"],g:"restorative"},
{s:"dentures",n:"Dentures",c:"restorative",ic:"denture",d:"Comfortable, natural-looking removable or implant-retained replacement teeth.",
intro:"Dentures are removable replacements for missing teeth. Partial dentures replace some teeth; complete dentures replace a full arch. Implant-retained dentures can add stability.",
ben:["Restore appearance and support facial profile","Improve chewing and speech","Partial, complete and implant-retained options","Adjustable as your mouth changes"],
who:["People missing several or all teeth","Those not suitable for, or not wishing to have, implants","Existing denture wearers wanting a better fit"],
prob:["Multiple missing teeth","Loose or worn dentures","Difficulty eating"],
steps:[["Consultation","Examination and discussion of denture types."],["Impressions","Accurate impressions and bite records are taken."],["Try-in","A trial denture lets you check fit and appearance."],["Fitting","Final dentures are fitted and adjusted."]],
after:["Expect an adjustment period while you get used to them","Clean dentures daily and remove at night unless advised otherwise","Return for adjustments if anything rubs"],
faq:[["How long does it take to get used to dentures?","Most people adapt over a few weeks; follow-up adjustments help."],["Can dentures be secured with implants?","Yes, in suitable cases implants can stabilise a denture."]],
rel:["dental-implants","bridges","crowns"],g:"restorative"},
{s:"clear-aligners",n:"Clear Aligners",c:"orthodontics",ic:"aligner",d:"Discreet, removable aligners that gradually straighten teeth.",
intro:"Clear aligners are a series of custom, transparent trays that move teeth gradually. They are removable for eating and cleaning, and treatment is planned digitally from a 3D scan.",
ben:["Nearly invisible during treatment","Removable for meals and brushing","Digital plan shows predicted tooth movement","Fewer brackets and wires to manage"],
who:["Teens and adults with mild to moderate crowding or spacing","People who will wear aligners for the prescribed hours each day","Patients seeking a discreet option"],
prob:["Crowded teeth","Gaps between teeth","Some bite issues"],
steps:[["Consultation & scan","A 3D scan and assessment to confirm suitability."],["Digital plan","Your treatment is mapped stage by stage."],["Aligner series","You change aligners as directed, with periodic reviews."],["Retention","Retainers maintain the new position."]],
after:["Wear aligners for the hours your dentist prescribes","Clean aligners and teeth before reinserting","Wear retainers as directed after treatment"],
faq:[["How long does aligner treatment take?","It varies with the complexity of tooth movement; your dentist will estimate a timeline after your scan."],["Are aligners suitable for everyone?","Not every case is suitable. Some movements are better treated with fixed braces."]],
rel:["traditional-braces","teeth-whitening","smile-makeover"],g:"aligners"},
{s:"traditional-braces",n:"Traditional Braces",c:"orthodontics",ic:"braces",d:"Precise fixed orthodontics for complex alignment and bite correction.",
intro:"Fixed braces use brackets bonded to the teeth and a wire that is adjusted over time. They give fine control over tooth movement and suit a wide range of cases, including complex bites.",
ben:["Effective for complex movements","Metal and tooth-coloured ceramic options","Nothing to remember to wear","Suitable for children, teens and adults"],
who:["Patients with significant crowding or bite problems","Children and teens during growth","Adults with complex alignment needs"],
prob:["Severe crowding","Overbite, underbite or crossbite","Rotated teeth"],
steps:[["Assessment","Examination, X-rays and records."],["Fitting","Brackets and wires are placed."],["Adjustments","Regular visits to adjust the wires."],["Retention","Braces are removed and retainers fitted."]],
after:["Some soreness after adjustments is normal","Avoid hard, sticky foods that can break brackets","Brush carefully around brackets and wires"],
faq:[["How long do braces take?","Treatment length depends on the case; your orthodontist will estimate it at the start."],["Are ceramic braces available?","Yes, tooth-coloured brackets are available as a less visible option."]],
rel:["clear-aligners","dental-checkups","pediatric-dentistry"],g:"aligners"},
{s:"dental-checkups",n:"Dental Checkups",c:"general",ic:"mirror",d:"Thorough examinations that catch problems early and keep your mouth healthy.",
intro:"A checkup is a thorough examination of your teeth, gums and mouth, including screening for decay, gum disease and signs of oral cancer. X-rays are taken only when clinically needed.",
ben:["Early detection of problems","Oral cancer screening","Personalised prevention advice","Recall interval tailored to your risk"],
who:["Everyone, from children to older adults","New patients joining the clinic","Anyone with pain or concerns"],
prob:["Undetected decay","Early gum disease","Wear and cracks"],
steps:[["History","We review your medical history and concerns."],["Examination","Teeth, gums, bite and soft tissues are checked."],["Imaging","X-rays only when clinically indicated."],["Plan","We explain findings and any recommended treatment."]],
after:["Follow the home-care advice given","Book your next visit at the interval recommended for you"],
faq:[["How often should I have a checkup?","Your dentist will recommend an interval based on your oral health and risk factors."],["Do I need X-rays every time?","No. X-rays are taken only when clinically necessary."]],
rel:["professional-cleaning","fillings","gum-treatment"]},
{s:"fillings",n:"Fillings",c:"general",ic:"fill",d:"Tooth-coloured fillings that repair decay and restore strength discreetly.",
intro:"Fillings repair teeth damaged by decay or minor fractures. We use tooth-coloured composite materials that bond to the tooth and blend with your natural shade.",
ben:["Stops decay progressing","Tooth-coloured and discreet","Conserves healthy tooth structure","Usually completed in one visit"],
who:["Teeth with cavities","Minor fractures","Old fillings that need replacing for a clinical reason"],
prob:["Tooth decay","Small fractures","Worn or failing fillings"],
steps:[["Diagnosis","Examination, and an X-ray if needed."],["Anaesthetic","The area is numbed for comfort."],["Removing decay","Decay is removed and the tooth cleaned."],["Restoration","Composite is placed, shaped and polished."]],
after:["Avoid chewing until numbness wears off","Mild sensitivity may settle over a few days","Contact us if your bite feels high"],
faq:[["Are white fillings strong?","Modern composites are durable for most fillings; your dentist will advise on large restorations."],["Can you replace my old silver fillings?","We replace fillings when there is a clinical reason, and will discuss options with you."]],
rel:["dental-checkups","crowns","root-canal"]},
{s:"professional-cleaning",n:"Professional Cleaning",c:"general",ic:"drop",d:"Gentle scaling and polishing to remove buildup and keep gums healthy.",
intro:"A professional clean removes plaque and hardened tartar that brushing cannot, then polishes the teeth. It is an important part of preventing gum disease.",
ben:["Removes tartar and surface stains","Helps prevent gum disease","Fresher breath","Personalised brushing and flossing advice"],
who:["Everyone, as part of routine care","People with bleeding gums","Patients with braces or implants"],
prob:["Tartar buildup","Surface staining","Bleeding gums"],
steps:[["Assessment","Gums are checked and measured where needed."],["Scaling","Tartar is removed with ultrasonic and hand instruments."],["Polishing","Teeth are polished to remove stains."],["Advice","Tailored home-care tips."]],
after:["Gums may feel tender for a day","Keep up daily brushing and interdental cleaning"],
faq:[["Does cleaning hurt?","Most people find it comfortable; tell us if you're sensitive and we'll adjust."],["How often should I have a clean?","Your dentist or hygienist will recommend an interval based on your gum health."]],
rel:["dental-checkups","gum-treatment","teeth-whitening"]},
{s:"root-canal",n:"Root Canal Treatment",c:"specialized",ic:"root",d:"Gentle treatment to save an infected tooth and relieve pain.",
intro:"Root canal treatment removes infected or inflamed pulp from inside a tooth, then cleans, shapes and seals the canals. It allows the natural tooth to be kept rather than extracted.",
ben:["Saves your natural tooth","Relieves pain from infection","Performed under local anaesthetic","Usually followed by a crown for strength"],
who:["Teeth with deep decay or infection","Teeth with persistent sensitivity or pain","Cracked teeth with pulp involvement"],
prob:["Toothache","Abscess or swelling","Prolonged sensitivity to hot or cold"],
steps:[["Diagnosis","Examination and X-rays."],["Access","The tooth is numbed and the pulp chamber opened."],["Cleaning","Canals are cleaned, shaped and disinfected."],["Sealing","Canals are filled and the tooth restored."]],
after:["Some tenderness for a few days is normal","Avoid chewing hard foods on the tooth until it is restored","A crown is often recommended"],
faq:[["Is root canal treatment painful?","It is carried out under local anaesthetic, and many people find it similar to having a filling."],["What's the alternative?","The alternative is usually extraction; your dentist will discuss the options."]],
rel:["crowns","fillings","dental-implants"]},
{s:"gum-treatment",n:"Gum Treatment",c:"specialized",ic:"gum",d:"Diagnosis and care for gum disease to protect the foundation of your smile.",
intro:"Gum (periodontal) treatment manages inflammation and infection of the gums and supporting bone. Treatment ranges from deep cleaning to ongoing maintenance, depending on severity.",
ben:["Reduces inflammation and bleeding","Helps protect teeth from loosening","Fresher breath","Supports implant and restorative care"],
who:["People with bleeding or receding gums","Those with persistent bad breath","Patients with loose teeth"],
prob:["Bleeding gums","Gum recession","Periodontal pockets"],
steps:[["Assessment","Gum measurements and X-rays."],["Deep cleaning","Root surface cleaning under local anaesthetic if needed."],["Review","Healing is assessed after several weeks."],["Maintenance","Regular periodontal maintenance visits."]],
after:["Gums may be tender after deep cleaning","Thorough home care is essential","Not smoking supports gum healing"],
faq:[["Is gum disease reversible?","Early gum disease (gingivitis) can usually be reversed with good care; advanced disease can be managed, but lost bone does not simply grow back."],["Why do my gums bleed?","Bleeding is often a sign of inflammation; book an examination to find the cause."]],
rel:["professional-cleaning","dental-checkups","dental-implants"]},
{s:"pediatric-dentistry",n:"Pediatric Dentistry",c:"specialized",ic:"child",d:"Gentle, reassuring dental care for children from their first tooth.",
intro:"Children's dentistry focuses on prevention, healthy habits and positive experiences. We take time to explain each step and keep visits calm and friendly.",
ben:["Calm, child-friendly appointments","Preventive care such as fluoride and fissure sealants","Monitoring growth and tooth development","Practical advice for parents on diet and brushing"],
who:["Babies and toddlers from their first tooth","School-age children","Teens"],
prob:["Early decay","Dental anxiety","Developing bite issues"],
steps:[["Welcome","A relaxed introduction to the clinic."],["Examination","A gentle check of teeth and gums."],["Prevention","Cleaning, fluoride or sealants where appropriate."],["Guidance","Practical advice for parents."]],
after:["Supervise brushing until children can brush well","Limit sugary snacks and drinks between meals"],
faq:[["When should my child first see a dentist?","Many dental organisations recommend a first visit when the first tooth appears or by the first birthday."],["How can I help an anxious child?","Keep the visit positive and let us know about any worries beforehand."]],
rel:["dental-checkups","fillings","traditional-braces"]},
{s:"wisdom-tooth-removal",n:"Wisdom Tooth Removal",c:"specialized",ic:"extract",d:"Careful assessment and removal of problematic wisdom teeth.",
intro:"Wisdom teeth sometimes lack room to come through properly and can cause pain, infection or damage to neighbouring teeth. We assess them with X-rays and recommend removal only when it is clinically appropriate.",
ben:["Relieves recurrent pain and infection","Protects neighbouring teeth","Planned with imaging","Carried out under local anaesthetic"],
who:["People with impacted or partially erupted wisdom teeth","Recurrent gum infection around wisdom teeth","Decayed wisdom teeth that cannot be restored"],
prob:["Pain at the back of the mouth","Swelling and infection","Crowding pressure"],
steps:[["Assessment","Examination and X-ray or 3D scan."],["Planning","We explain the procedure, risks and recovery."],["Removal","The tooth is removed under local anaesthetic."],["Recovery","Aftercare instructions, and a review if needed."]],
after:["Expect some swelling and discomfort for a few days","Eat soft foods and avoid smoking","Follow instructions to protect the healing socket"],
faq:[["Do all wisdom teeth need removing?","No. Wisdom teeth that are healthy and functioning often don't need removal."],["How long is recovery?","Most people recover over several days to a week, depending on complexity."]],
rel:["dental-checkups","gum-treatment","root-canal"]}
];
const TIMG={"teeth-whitening":"whitening","dental-veneers":"veneers","smile-makeover":"makeover","cosmetic-bonding":"bonding","dental-implants":"implants","crowns":"crowns","bridges":"bridges","dentures":"dentures","clear-aligners":"aligners","traditional-braces":"braces","dental-checkups":"checkups","fillings":"fillings","professional-cleaning":"cleaning","root-canal":"rootcanal","gum-treatment":"gum","pediatric-dentistry":"pediatric","wisdom-tooth-removal":"wisdom"};
const TAG={"dental-implants":"Restore your smile.","teeth-whitening":"Brighter, whiter smile.","clear-aligners":"Straighten discreetly.","dental-veneers":"Transform your smile.","smile-makeover":"A more confident you."};
T.forEach(t=>{t.img=TIMG[t.s]});
const TB=Object.fromEntries(T.map(t=>[t.s,t]));
const SIGNATURE=["dental-implants","teeth-whitening","clear-aligners","dental-veneers","smile-makeover","__cosmetic"];
const TEAM=[
 {s:"principal-dentist",name:"Dr. Neha Sharma",qual:"MDS, Prosthodontics",img:"doc1",role:"Principal Dentist",spec:"Implant & Restorative Dentistry",cats:["restorative","general","specialized"],
  short:"Leads complex restorative and implant care, rebuilding comfortable, natural-looking smiles that are designed to last.",
  bio:["Dr. Neha Sharma is Aurelia's principal dentist and a prosthodontist — a specialist in restoring and replacing teeth. Her work centres on dental implants, crowns, bridges and full-mouth rehabilitation, where function, comfort and appearance all have to come together.",
       "She is known among patients for careful planning: every restorative case begins with a thorough examination, imaging where clinically needed, and a written plan that sets out each option, its timeline and its trade-offs. She believes the best treatment is often the most conservative one that will genuinely last.",
       "As clinical lead, she also oversees Aurelia's standards for sterilisation, record-keeping and patient follow-up, and mentors the wider team."],
  focus:["Dental implants — single teeth to full arches","Crowns, bridges and full-mouth rehabilitation","Replacing failing restorations","Dentures and implant-retained dentures"],
  approach:"Plans backwards from the result you want, then chooses the most conservative route that will reliably get there.",
  treat:["dental-implants","crowns","bridges","dentures","root-canal","dental-checkups"]},
 {s:"orthodontist",name:"Dr. Arjun Mehta",qual:"MDS, Orthodontics",img:"doc2",role:"Orthodontist",spec:"Clear Aligners & Braces",cats:["orthodontics"],
  short:"Straightens teeth and corrects bites for children, teens and adults — with clear aligners or fixed braces.",
  bio:["Dr. Arjun Mehta is Aurelia's orthodontist, specialising in the alignment of teeth and the correction of bite problems. He treats children, teenagers and adults, using both clear aligners and fixed braces depending on what each case needs.",
       "His consultations start with a 3D scan and a frank conversation about what orthodontics can and cannot achieve. Where aligners are suitable he maps tooth movement digitally so patients can see the planned stages before committing; where fixed braces will do a better job, he explains why.",
       "He has a particular interest in early assessment for children, helping parents understand when to act and when simply to monitor growth."],
  focus:["Clear aligner therapy","Ceramic and metal fixed braces","Early orthodontic assessment for children","Retention and relapse prevention"],
  approach:"Recommends the appliance that suits the case — not the other way round — and keeps patients informed at every stage.",
  treat:["clear-aligners","traditional-braces","pediatric-dentistry","dental-checkups"]},
 {s:"cosmetic-dentist",name:"Dr. Rohan Nair",qual:"MDS, Cosmetic Dentistry",img:"doc3",role:"Cosmetic Dentist",spec:"Veneers, Whitening & Smile Design",cats:["cosmetic"],
  short:"Designs natural, balanced smiles with veneers, bonding and whitening — always starting from healthy foundations.",
  bio:["Dr. Rohan Nair leads cosmetic dentistry at Aurelia. His work includes porcelain and composite veneers, cosmetic bonding, professional whitening and complete smile makeovers.",
       "He uses digital smile design and trial mock-ups so patients can preview proportions and shade before any irreversible step. His aim is a smile that looks like the best version of the patient's own teeth — never a one-size-fits-all result.",
       "He works closely with the restorative and orthodontic team, because many of the most natural cosmetic results begin with small changes in alignment or with treating gum health first."],
  focus:["Porcelain and composite veneers","Digital smile design and mock-ups","Professional teeth whitening","Cosmetic bonding and contouring"],
  approach:"Shows you the proposed result first, and favours the least invasive option that achieves it.",
  treat:["dental-veneers","smile-makeover","teeth-whitening","cosmetic-bonding","professional-cleaning"]}
];
const GCATS=[["implants","Dental Implants"],["whitening","Teeth Whitening"],["veneers","Veneers"],["makeover","Smile Makeovers"],["aligners","Clear Aligners"],["restorative","Restorative Dentistry"]];
const CASES=[
 {id:"case-1",g:"veneers",k:"veneers",t:"Chipped front teeth",tr:"dental-veneers"},
 {id:"case-2",g:"whitening",k:"whitening",t:"Surface staining",tr:"teeth-whitening"},
 {id:"case-3",g:"makeover",k:"makeover",t:"Colour and alignment",tr:"smile-makeover"},
 {id:"case-4",g:"implants",k:"implants",t:"Missing tooth",tr:"dental-implants"},
 {id:"case-5",g:"aligners",k:"aligners",t:"Crowded teeth",tr:"clear-aligners"},
 {id:"case-6",g:"restorative",k:"restorative",t:"Uneven, chipped edges",tr:"crowns"}
];
const BCATS=["Oral Health","Dental Implants","Cosmetic Dentistry","Teeth Whitening","Dental Hygiene","Preventive Care","Children's Dental Health"];
const POSTS=[
{s:"how-often-should-you-visit-the-dentist",img:"checkups",c:"Preventive Care",t:"How often should you really visit the dentist?",r:4,date:"12 Nov 2026",ex:"Why the right checkup interval depends on you — and what happens at a routine visit.",ic:"mirror",rel:["dental-checkups","professional-cleaning"],
sec:[["There is no single right interval","Many people grow up hearing that everyone needs a checkup every six months. In practice, your dentist sets a recall interval based on your own oral health, history and risk factors. Someone with healthy gums and no recent decay may be seen less often than someone managing gum disease."],["What happens at a checkup","A routine examination looks at your teeth, gums, bite and the soft tissues of your mouth, including screening for signs of oral cancer. X-rays are taken only when they are clinically justified, and your dentist will explain anything they find."],["Signs you shouldn't wait","Book sooner if you notice persistent pain, swelling, bleeding gums, a broken tooth, or a mouth sore that hasn't healed within two weeks."]]},
{s:"implant-or-bridge",img:"bridges",c:"Dental Implants",t:"Implant or bridge: choosing how to replace a missing tooth",r:5,date:"28 Oct 2026",ex:"Two proven ways to fill a gap, and the questions that help you decide.",ic:"implant",rel:["dental-implants","bridges"],
sec:[["Two different approaches","An implant replaces the root of a missing tooth with a post placed in the jawbone, topped with a crown. A bridge spans the gap by anchoring an artificial tooth to crowns on the neighbouring teeth."],["What influences the choice","The health of the adjacent teeth, the amount of bone available, your general health, timescale and budget all matter. If neighbouring teeth already have large fillings, crowning them for a bridge may make sense; if they are untouched, an implant avoids altering them."],["Questions to ask","Ask how each option is cleaned, how long treatment would take, what maintenance involves, and what happens if a restoration needs replacing in the future."]]},
{s:"teeth-whitening-and-sensitivity",img:"whitening",c:"Teeth Whitening",t:"Teeth whitening and sensitivity: what to expect",r:4,date:"15 Oct 2026",ex:"Why teeth can feel sensitive during whitening, and simple ways to stay comfortable.",ic:"spark",rel:["teeth-whitening","dental-veneers"],
sec:[["Why sensitivity happens","Whitening gels work by passing through enamel to break down stain molecules. During this process some people feel short, sharp twinges, particularly to cold. For most people this is temporary and settles after treatment ends."],["Staying comfortable","Your dentist may suggest a desensitising toothpaste before and during treatment, adjust the gel strength or wear time, or spread sessions out."],["When whitening isn't advised","Untreated decay, gum disease or exposed roots should be addressed first. Whitening also won't change the colour of crowns, veneers or fillings, which is worth planning for."]]},
{s:"brushing-and-interdental-cleaning",img:"brush",c:"Dental Hygiene",t:"Brushing and interdental cleaning, done properly",r:3,date:"30 Sep 2026",ex:"Small changes to your daily routine that make a real difference.",ic:"drop",rel:["professional-cleaning","dental-checkups"],
sec:[["Brushing basics","Brush twice a day for about two minutes with a fluoride toothpaste, angling the bristles towards the gumline. Spit, don't rinse, so the fluoride stays on your teeth longer."],["Between the teeth","A toothbrush can't reach between teeth. Floss or interdental brushes once a day remove plaque from those surfaces — your hygienist can show you which size suits you."],["Replace your brush","Change your toothbrush or brush head about every three months, or sooner if the bristles splay."]]},
{s:"before-choosing-veneers",img:"shade",c:"Cosmetic Dentistry",t:"Three things to know before choosing veneers",r:5,date:"18 Sep 2026",ex:"Materials, preparation and care — the essentials before you commit.",ic:"veneer",rel:["dental-veneers","smile-makeover"],
sec:[["Porcelain or composite","Porcelain veneers are made in a laboratory and are generally more stain-resistant. Composite veneers are built directly on the tooth and are usually quicker and easier to repair."],["Preparation is usually involved","Porcelain veneers often require a thin layer of enamel to be removed, which means the decision is generally irreversible. Ask your dentist exactly how much preparation your plan needs."],["Care and longevity","Veneers need the same brushing, interdental cleaning and checkups as natural teeth. Habits like grinding or biting hard objects can shorten their life, so a night guard may be recommended."]]},
{s:"your-childs-first-dental-visit",img:"child2",c:"Children's Dental Health",t:"Your child's first dental visit: a parent's guide",r:4,date:"4 Sep 2026",ex:"When to book, what happens, and how to make it a positive experience.",ic:"child",rel:["pediatric-dentistry","dental-checkups"],
sec:[["When to go","Many dental organisations recommend a first visit when the first tooth appears or by the first birthday. Early visits are mostly about getting familiar with the clinic and giving parents practical advice."],["What happens","The dentist takes a gentle look at your child's teeth and gums — often with your child sitting on your lap — and talks about brushing, diet and teething."],["Making it positive","Keep the language simple and upbeat, avoid passing on your own worries, and choose a time of day when your child is usually rested."]]},
{s:"early-signs-of-gum-disease",img:"floss",c:"Oral Health",t:"Bleeding gums? Early signs of gum disease to watch for",r:4,date:"21 Aug 2026",ex:"Gum disease is common and often painless at first. Here's what to look out for.",ic:"gum",rel:["gum-treatment","professional-cleaning"],
sec:[["Early warning signs","Gums that bleed when you brush or floss, redness, swelling and persistent bad breath can all be early signs of gingivitis — the reversible stage of gum disease."],["Why it matters","Without treatment, gingivitis can progress to periodontitis, where the tissues and bone supporting the teeth are affected. This can lead to receding gums and, eventually, loose teeth."],["What helps","Thorough daily cleaning, regular professional cleans and not smoking all support gum health. If your gums bleed regularly, book an examination."]]}
];
const PB=Object.fromEntries(POSTS.map(p=>[p.s,p]));

/* ============ ILLUSTRATIONS ============ */
let uid=0;
function smile(v,after){
  const id="s"+(++uid);
  const sh=after?["#fbf8f1","#e2dccd"]:v==="stain"?["#e2cd96","#b79c62"]:["#efe9dc","#cfc5b0"];
  const W=[22,26,28,34,34,28,26,22],H=[40,47,45,55,55,45,47,40];
  const gap=(!after&&v==="gap")?8:1.4;const tot=W.reduce((a,b)=>a+b,0)+gap*7;
  let x=200-tot/2,up="",lo="";
  const LW=[18,20,21,23,23,21,20,18];const ltot=LW.reduce((a,b)=>a+b,0)+7*1.2;let lx=200-ltot/2;
  LW.forEach((w,i)=>{const c=Math.abs(i-3.5);const top=128-c*c*1.2,bot=top+40;lo+=`<rect x="${lx.toFixed(1)}" y="${top.toFixed(1)}" width="${w}" height="40" rx="${w*.3}" fill="url(#lg${id})" stroke="rgba(0,0,0,.25)" stroke-width=".7"/>`;lx+=w+1.2});
  W.forEach((w,i)=>{
    const c=Math.abs(i-3.5);const h=H[i]*((!after&&v==="worn")?.8:1);
    const top=76+c*1.6,bot=top+h-c*c*.9;
    if(!after&&v==="missing"&&i===5){x+=w+gap;return}
    const rot=(!after&&v==="crowd")?(i%2?1:-1)*(i>1&&i<6?8:3):0;
    up+=`<g transform="rotate(${rot} ${(x+w/2).toFixed(1)} ${bot.toFixed(1)})"><rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w}" height="${(bot-top).toFixed(1)}" rx="${(w*.36).toFixed(1)}" fill="url(#tg${id})" stroke="rgba(60,40,30,.28)" stroke-width=".8"/><rect x="${(x+w*.22).toFixed(1)}" y="${(top+8).toFixed(1)}" width="${(w*.18).toFixed(1)}" height="${((bot-top)*.5).toFixed(1)}" rx="2" fill="#fff" opacity="${after?.35:.18}"/></g>`;
    if(!after&&v==="chip"&&i===3)up+=`<path d="M${(x+w-13).toFixed(1)} ${(bot+1).toFixed(1)}L${(x+w+1).toFixed(1)} ${(bot-12).toFixed(1)}L${(x+w+1).toFixed(1)} ${(bot+1).toFixed(1)}z" fill="#1d0f0e"/>`;
    if(!after&&v==="stain")up+=`<rect x="${(x+3).toFixed(1)}" y="${(bot-15).toFixed(1)}" width="${w-6}" height="9" rx="3" fill="#94763d" opacity=".35"/>`;
    x+=w+gap;
  });
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${after?"After":"Before"} — illustration"><defs><radialGradient id="bg${id}" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3a2b25"/><stop offset="1" stop-color="#120d0b"/></radialGradient><linearGradient id="tg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh[0]}"/><stop offset="1" stop-color="${sh[1]}"/></linearGradient><linearGradient id="lg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh[1]}"/><stop offset="1" stop-color="${sh[0]}"/></linearGradient><clipPath id="m${id}"><path d="M78 96Q200 74 322 96Q200 214 78 96Z"/></clipPath><linearGradient id="lp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4c46"/><stop offset="1" stop-color="#5a2f2b"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#bg${id})"/><path d="M78 96Q200 74 322 96Q200 214 78 96Z" fill="#1d0f0e"/><g clip-path="url(#m${id})">${lo}${up}</g>
  <path d="M60 98Q130 50 200 68Q270 50 340 98Q200 76 60 98Z" fill="url(#lp${id})"/><path d="M60 98Q200 250 340 98Q200 216 60 98Z" fill="url(#lp${id})"/><path d="M150 186Q200 200 250 186" stroke="#c98a80" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}
function scene(kind){
  const id="sc"+(++uid);
  const g=`<defs><linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1f19"/><stop offset="1" stop-color="#0b0c0a"/></linearGradient><radialGradient id="l${id}" cx=".5" cy="0" r=".8"><stop offset="0" stop-color="#E8CB91" stop-opacity=".38"/><stop offset="1" stop-color="#E8CB91" stop-opacity="0"/></radialGradient><linearGradient id="f${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15160f"/><stop offset="1" stop-color="#070806"/></linearGradient></defs>`;
  const room=`<rect width="400" height="300" fill="url(#w${id})"/><path d="M0 300L110 210H290L400 300Z" fill="url(#f${id})"/><path d="M0 0L110 60H290L400 0" fill="#121310"/><rect x="110" y="60" width="180" height="150" fill="#16170f"/><path d="M110 60V210M290 60V210M0 300L110 210M400 300L290 210M0 0L110 60M400 0L290 60" stroke="rgba(213,174,101,.18)" stroke-width=".8" fill="none"/><rect x="150" y="64" width="100" height="2" rx="1" fill="#E8CB91" opacity=".9"/><rect width="400" height="300" fill="url(#l${id})"/>`;
  const gold="rgba(213,174,101,.75)";
  const obj={
    reception:`<path d="M120 252L280 252L268 196L132 196Z" fill="#1b1c16" stroke="${gold}" stroke-width=".8"/><path d="M132 196H268" stroke="#E8CB91" stroke-width="1.6"/><g transform="translate(188 110) scale(1)" fill="none" stroke="#D5AE65" stroke-width=".9"><path d="${TOOTH}"/></g><text x="200" y="152" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="13" letter-spacing="5" fill="#D5AE65">AURELIA</text><ellipse cx="310" cy="250" rx="16" ry="5" fill="#0d0e0b"/><path d="M310 248C300 225 296 210 304 196M310 248C318 226 324 214 318 200M310 248V205" stroke="#5c6b4a" stroke-width="1.4" fill="none"/>`,
    room:`<ellipse cx="200" cy="262" rx="78" ry="10" fill="#060705"/><path d="M150 258H250L240 236H160Z" fill="#202119"/><path d="M146 232C150 214 170 206 196 206H246C262 206 270 196 276 178L292 182C286 208 270 226 246 230H170Z" fill="#26271f" stroke="${gold}" stroke-width=".8"/><path d="M276 178L296 150" stroke="#2c2d24" stroke-width="10" stroke-linecap="round"/><path d="M120 80Q170 70 190 120" stroke="#3a3b31" stroke-width="3" fill="none"/><ellipse cx="192" cy="126" rx="18" ry="8" fill="#E8CB91" opacity=".85"/><ellipse cx="192" cy="140" rx="60" ry="30" fill="#E8CB91" opacity=".06"/>`,
    equipment:`<rect x="140" y="96" width="120" height="78" rx="6" fill="#0d0e0b" stroke="${gold}" stroke-width=".9"/><g transform="translate(184 112) scale(1.35)" fill="none" stroke="#E8CB91" stroke-width=".6"><path d="${TOOTH}"/><path d="M5 10h14M6 14h12M9 4v17M15 4v17" opacity=".35"/></g><path d="M200 174V226M170 230H230" stroke="#2c2d24" stroke-width="5" stroke-linecap="round"/><rect x="290" y="186" width="34" height="64" rx="5" fill="#1d1e18" stroke="${gold}" stroke-width=".6"/><circle cx="307" cy="204" r="6" fill="none" stroke="#D5AE65" stroke-width=".8"/>`,
    consult:`<ellipse cx="200" cy="232" rx="70" ry="14" fill="#1d1e18" stroke="${gold}" stroke-width=".8"/><path d="M200 246V268" stroke="#2c2d24" stroke-width="4"/><path d="M104 262V222Q104 206 120 206H134V262" fill="#22231c"/><path d="M296 262V222Q296 206 280 206H266V262" fill="#22231c"/><rect x="150" y="84" width="100" height="62" rx="4" fill="#0d0e0b" stroke="${gold}" stroke-width=".8"/><path d="M168 116Q200 136 232 116" stroke="#E8CB91" stroke-width="1.2" fill="none"/><circle cx="214" cy="230" r="4" fill="#E8CB91" opacity=".7"/>`,
    interior:`${[0,1,2,3].map(i=>{const s=1-i*.2,w=150*s,h=180*s,x=200-w/2,y=228-h;return `<path d="M${x} 228V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V228" fill="none" stroke="rgba(213,174,101,${.55-i*.1})" stroke-width="${1-i*.15}"/>`}).join("")}<ellipse cx="200" cy="232" rx="90" ry="6" fill="#E8CB91" opacity=".08"/><circle cx="200" cy="120" r="3" fill="#E8CB91"/>`
  };
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of ${kind}">${g}${room}${obj[kind]||""}</svg>`;
}
function portrait(i){
  const id="pt"+(++uid);const tones=[["#3a3026","#1c1712"],["#2f2a22","#16130f"],["#363027","#1a1611"]][i%3];
  return `<svg viewBox="0 0 300 322" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait placeholder"><defs><radialGradient id="g${id}" cx=".7" cy=".2" r=".8"><stop offset="0" stop-color="#E8CB91" stop-opacity=".25"/><stop offset="1" stop-color="#E8CB91" stop-opacity="0"/></radialGradient><linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tones[0]}"/><stop offset="1" stop-color="${tones[1]}"/></linearGradient></defs><rect width="300" height="322" fill="url(#g${id})"/><ellipse cx="150" cy="126" rx="48" ry="58" fill="url(#b${id})"/><path d="M40 322C48 248 92 206 150 206S252 248 260 322Z" fill="url(#b${id})"/><path d="M196 104C204 124 202 150 192 170" stroke="#E8CB91" stroke-opacity=".55" stroke-width="1.4" fill="none"/><path d="M226 240C244 262 254 290 258 322" stroke="#E8CB91" stroke-opacity=".45" stroke-width="1.4" fill="none"/><path d="M118 214L150 262L182 214" stroke="rgba(246,241,231,.25)" stroke-width="1.2" fill="none"/><text x="150" y="304" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" fill="#A6A398">Portrait to be added</text></svg>`;
}
function mapArt(){
  return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="400" fill="#0d0e0b"/>${Array.from({length:14},(_,i)=>`<path d="M${i*48-40} 0L${i*48+60} 400" stroke="#1c1d17" stroke-width="${i%4?6:12}"/>`).join("")}${Array.from({length:9},(_,i)=>`<path d="M0 ${i*50+10}L600 ${i*50-30}" stroke="#1c1d17" stroke-width="${i%3?5:11}"/>`).join("")}<path d="M0 290Q160 250 300 270T600 230" stroke="#1a2420" stroke-width="26" fill="none"/><circle cx="300" cy="186" r="70" fill="#D5AE65" opacity=".06"/><circle cx="300" cy="186" r="34" fill="#D5AE65" opacity=".1"/><path d="M300 210s-22-20-22-37a22 22 0 0 1 44 0c0 17-22 37-22 37z" fill="#D5AE65"/><circle cx="300" cy="173" r="8" fill="#0d0e0b"/></svg>`;
}
const pic=(k,alt="",extra="")=>`<div class="timg photo ${extra}"><img src="${BASE}assets/img/${k}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
const timg=(n,extra="")=>`<div class="timg ${extra}"><div class="timg-in">${ic(n)}</div></div>`;
const toothFallback=`<svg class="fallback" viewBox="0 0 500 510" role="img" aria-label="Ceramic tooth inside gold orbital rings"><defs><radialGradient id="tf1" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#ece6d8"/><stop offset="1" stop-color="#9d968a"/></radialGradient><radialGradient id="tf2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#D5AE65" stop-opacity=".35"/><stop offset="1" stop-color="#D5AE65" stop-opacity="0"/></radialGradient><linearGradient id="tf3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D5AE65" stop-opacity="0"/><stop offset=".5" stop-color="#E8CB91"/><stop offset="1" stop-color="#D5AE65" stop-opacity="0"/></linearGradient></defs><circle cx="250" cy="230" r="210" fill="url(#tf2)"/><ellipse cx="250" cy="452" rx="150" ry="16" fill="#000" opacity=".6"/><ellipse cx="250" cy="250" rx="215" ry="62" fill="none" stroke="url(#tf3)" stroke-width="1.6" transform="rotate(-14 250 250)"/><ellipse cx="250" cy="250" rx="185" ry="48" fill="none" stroke="url(#tf3)" stroke-width="1.1" transform="rotate(10 250 250)"/><g transform="translate(130 92) scale(10)"><path d="${TOOTH}" fill="url(#tf1)" stroke="#E8CB91" stroke-width=".06"/></g></svg>`;

/* ============ SHARED COMPONENTS ============ */
const tcard=(t,i=0)=>`<article class="tcard reveal d${i%4}">${pic(t.img,t.n)}<div class="tb"><span class="cat">${CATS.find(c=>c.k===t.c).n}</span><h3><a class="stretch" href="#t-${t.s}">${t.n}</a></h3><p>${t.d}</p><span class="link">Learn more ${ic("arrow")}</span></div></article>`;
const pcard=(m,i)=>`<article class="pcard reveal d${i}"><div class="portrait"><img src="${BASE}assets/img/${m.img}.jpg" alt="Portrait of ${m.name}" loading="lazy"><span class="sample">Sample profile</span></div><div class="pb"><div class="role">${m.role}</div><h3>${m.name}</h3><dl><dt>Qualification</dt><dd>${m.qual}</dd><dt>Specialty</dt><dd>${m.spec}</dd><dt>Experience</dt><dd><span class="ph" title="Add verified experience">Verified details to add</span></dd></dl><a class="link" href="#team-${m.s}">View profile ${ic("arrow")}</a></div></article>`;
const baSlider=c=>`<div class="ba" data-ba><div class="ba-l before"><img src="${BASE}assets/ba/${c.k}-before.jpg" alt="${esc(c.t)} — before (illustrative)" loading="lazy" draggable="false"><span class="tag l">Before</span></div><div class="ba-l after"><img src="${BASE}assets/ba/${c.k}-after.jpg" alt="${esc(c.t)} — after (illustrative)" loading="lazy" draggable="false"><span class="tag r">After</span></div><div class="ba-h"><span>${ic("lr")}</span></div><input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after"></div>`;
const caseCard=(c,i=0)=>`<article class="case reveal d${i%3}" data-g="${c.g}">${baSlider(c)}<div class="cb"><div><span>${GCATS.find(g=>g[0]===c.g)[1]}</span><b>${c.t}</b></div><div style="display:flex;gap:8px"><button class="ico-btn" data-view="${c.id}" aria-label="View full screen">${ic("expand")}</button><a class="ico-btn" href="#${c.id}" aria-label="Case details">${ic("arrow")}</a></div></div></article>`;
const illusNote=`<p class="note" style="margin-top:18px">${ic("info")} Illustrative demo images, not patient results. Replace with consented patient cases before launch.</p>`;
const bcard=(p,i=0)=>`<article class="bcard reveal d${i%3}"><div class="bimg"><div>${pic(p.img,p.t)}</div></div><div class="bmeta"><b>${p.c}</b><span>${p.r} min read</span></div><h3><a class="stretch" href="#post-${p.s}" style="position:static">${p.t}</a></h3><span class="link">Read article ${ic("arrow")}</span></article>`;
const ctaBand=(h="Your Perfect Smile Starts Here.",s="Experience dentistry designed around you.")=>`<section class="band cta"><svg class="ghost" viewBox="0 0 24 24" aria-hidden="true"><path d="${TOOTH}" pathLength="120"/></svg><div class="wrap reveal"><div class="kicker" style="justify-content:center">Begin with a consultation</div><h2>${h}</h2><p class="lead">${s}</p><div class="hero-cta" style="justify-content:center"><a class="btn btn-gold" href="#book">Book Your Appointment ${ic("arrow")}</a><a class="btn btn-line" href="${telHref()}">${ic("phone")} ${esc(CFG.phoneDisplay)}</a></div></div></section>`;
const faqList=items=>`<div class="faq">${items.map(([q,a])=>`<details class="reveal"><summary>${q}<span class="pm">${ic("plus")}</span></summary><div class="ans">${a}</div></details>`).join("")}</div>`;
const reviewsBlock=(full=false)=>{
  const has=CFG.googleRating&&CFG.googleCount;const gurl=CFG.googleUrl?esc(CFG.googleUrl):"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CFG.mapsQuery);
  return `<div class="tst">${[0,1,2].map(i=>`<div class="tcard2 reveal d${i}"><span class="av">${ic("user")}</span><div><p class="q">“Verified Google review will appear here — text, rating and first name shown only with permission.”</p>${starRow(5,true)}<span class="small mute">— Patient name, where permitted</span></div></div>`).join("")}
  <a class="gcol reveal d3" href="${gurl}"><span class="small" style="display:flex;gap:6px;align-items:center">${full?"Leave a review":"Read more reviews"} ${ic("arrow")}</span><span class="g">${ic("google")}</span>${has?`<b>${esc(CFG.googleRating)} ★</b><span class="small mute">${esc(CFG.googleCount)} reviews</span>`:`<span class="small mute">on Google</span>`}</a></div><p class="note" style="margin-top:16px;justify-content:center">${ic("shield")} Review placeholders — only genuine Google reviews will be shown once your profile is connected.</p>`;
};
const breadcrumbs=items=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>${items.map(([n,h])=>`<span>/</span>${h?`<a href="#${h}">${n}</a>`:`<b style="font-weight:500;color:var(--ink)">${n}</b>`}`).join("")}</nav>`;
const pageHero=(crumbs,kick,title,lead,extra="")=>`<section class="phero"><div class="wrap">${breadcrumbs(crumbs)}<div class="kicker">${kick}</div><h1 style="max-width:16ch">${title}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const clinicGallery=()=>{const items=[["luxreception","Reception","Arrival lounge"],["room","Treatment rooms","Calm, private suites"],["equipment","Dental technology","Digital scanning"],["team","Our team","Planning together"],["lounge","Patient lounge","Light and material"],["building","The studio","Our building"]];
 return `<div class="scroller" id="clinicScroll">${items.map(([k,a,b])=>`<figure><div class="scene">${pic(k,a)}</div><figcaption><b style="font-weight:600">${a}</b><span>${b}</span></figcaption></figure>`).join("")}</div>`};

/* ============ CHROME ============ */
function renderChrome(){
  const megaCols=CATS.map(c=>`<div><h4><a href="#category-${c.k}" style="color:inherit;padding:0;font-size:inherit">${c.n.replace(" Dentistry","")}</a></h4>${T.filter(t=>t.c===c.k).map(t=>`<a href="#t-${t.s}">${t.n}</a>`).join("")}</div>`).join("");
  $("#chrome-top").innerHTML=`<div class="ann"><div class="wrap"><span style="display:flex;gap:22px"><a href="#book">${ic("tooth")} New Patient Consultation</a><a href="${telHref()}" class="hide-s">${ic("alert")} Emergency Dental Assistance</a><span class="hide-s">${ic("clock")} ${esc(hoursRows()[0]?.join(": ")||"")}</span></span><a class="hide-s" href="${telHref()}">${ic("phone")} ${P("phoneDisplay")}</a></div></div>
  <header class="hd" id="hd"><div class="hd-in"><a class="logo" href="#home" aria-label="Aurelia Dental Studio home"><span class="mark">${ic("tooth")}</span><span><b>AURELIA</b><small>DENTAL STUDIO</small></span></a>
  <nav class="nav" aria-label="Main"><a href="#home" data-nav="home">Home</a><div class="has-dd"><a href="#about" data-nav="about" aria-haspopup="true">About Us ${ic("chev")}</a><div class="dd"><div><h4>The Studio</h4><a href="#about">Our Story</a><a href="#team">Our Dentists</a><a href="#technology">Technology</a><a href="#tour">Clinic Tour</a><a href="#careers">Careers</a></div><div><h4>For Patients</h4><a href="#new-patients">New Patients</a><a href="#fees">Fees &amp; Payment</a><a href="#emergency">Emergency Care</a><a href="#aftercare">Aftercare</a><a href="#faq">FAQs</a><a href="#smile-assessment">Smile Assessment</a></div></div></div><div class="has-mega"><a href="#treatments" data-nav="treatments" aria-haspopup="true">Treatments ${ic("chev")}</a><div class="mega">${megaCols}<div class="mega-feat"><div><h4>Not sure where to start?</h4><p>Book a consultation and we'll recommend a plan around your goals.</p></div><a class="btn btn-gold btn-sm" href="#book">Book consultation</a></div></div></div><a href="#gallery" data-nav="gallery">Smile Gallery</a><a href="#reviews" data-nav="reviews">Reviews</a><a href="#blog" data-nav="blog">Blog</a><a href="#contact" data-nav="contact">Contact</a></nav>
  <div class="hd-act"><a class="hd-phone" href="${telHref()}">${ic("phone")}<span>${P("phoneDisplay")}</span></a><a class="ico-btn wa" href="${waHref()}" aria-label="Chat on WhatsApp">${ic("wa")}</a><a class="btn btn-gold btn-sm" href="#book">Book Appointment</a><button class="ico-btn burger" id="burger" aria-label="Open menu" aria-expanded="false">${ic("menu")}</button></div></div></header>
  <div class="drawer" id="drawer" aria-label="Menu"><button class="ico-btn x" data-closenav aria-label="Close menu">${ic("close")}</button><a class="big" href="#home">Home</a><details><summary>About ${ic("chev")}</summary><a href="#about">Our Story</a><a href="#team">Our Dentists</a><a href="#technology">Technology</a><a href="#tour">Clinic Tour</a><a href="#careers">Careers</a></details><details><summary>Patients ${ic("chev")}</summary><a href="#new-patients">New Patients</a><a href="#fees">Fees &amp; Payment</a><a href="#emergency">Emergency Care</a><a href="#aftercare">Aftercare</a><a href="#faq">FAQs</a><a href="#smile-assessment">Smile Assessment</a></details><details><summary>Treatments ${ic("chev")}</summary><a href="#treatments">All treatments</a>${T.map(t=>`<a href="#t-${t.s}">${t.n}</a>`).join("")}</details><a class="big" href="#gallery">Smile Gallery</a><a class="big" href="#reviews">Reviews</a><a class="big" href="#blog">Blog</a><a class="big" href="#contact">Contact</a><div style="display:flex;gap:10px;margin-top:28px;flex-wrap:wrap"><a class="btn btn-gold" href="#book">Book Appointment</a><a class="btn btn-line" href="${telHref()}">${ic("phone")} Call</a></div></div>`;
  const soc=[["instagram","ig","Instagram"],["facebook","fb","Facebook"],["youtube","yt","YouTube"],["linkedin","li","LinkedIn"]];
  $("#chrome-bot").innerHTML=`<footer class="ft"><div class="wrap"><div class="ft-grid"><div><a class="logo" href="#home"><span class="mark">${ic("tooth")}</span><span><b>AURELIA</b><small>DENTAL STUDIO</small></span></a><p class="mute small" style="margin-top:20px;max-width:34ch">Healthy Smiles. Happier Lives. Considered, modern dentistry — from preventive care to complete smile design.</p><div class="socials">${soc.map(([k,i,n])=>`<a class="ico-btn" href="${CFG[k]?esc(CFG[k]):"#contact"}" aria-label="${n}${CFG[k]?"":" (link to add)"}">${ic(i)}</a>`).join("")}</div></div>
  <div><h4>Patients</h4><ul><li><a href="#new-patients">New Patients</a></li><li><a href="#fees">Fees &amp; Payment</a></li><li><a href="#emergency">Emergency Care</a></li><li><a href="#aftercare">Aftercare</a></li><li><a href="#faq">FAQs</a></li><li><a href="#smile-assessment">Smile Assessment</a></li></ul></div><div><h4>Quick links</h4><ul><li><a href="#about">About Us</a></li><li><a href="#team">Our Dentists</a></li><li><a href="#technology">Technology</a></li><li><a href="#tour">Clinic Tour</a></li><li><a href="#careers">Careers</a></li><li><a href="#gallery">Smile Gallery</a></li><li><a href="#reviews">Reviews</a></li><li><a href="#blog">Blog</a></li><li><a href="#contact">Contact</a></li><li><a href="#book">Book Appointment</a></li></ul></div>
  <div><h4>Treatments</h4><ul>${["dental-implants","teeth-whitening","clear-aligners","dental-veneers","smile-makeover","root-canal"].map(s=>`<li><a href="#t-${s}">${TB[s].n}</a></li>`).join("")}<li><a href="#treatments">View all</a></li></ul></div>
  <div><h4>Contact</h4><ul><li>${P("address")}</li><li><a href="${telHref()}">${P("phoneDisplay")}</a></li><li><a href="mailto:${esc(CFG.email)}">${P("email")}</a></li><li><a href="${waHref()}">WhatsApp</a></li></ul></div>
  <div><h4>Newsletter</h4><p class="mute small">Occasional notes on oral health and clinic news. No spam.</p><form class="nl" id="nlForm" novalidate><input class="inp" type="email" name="email" placeholder="Your email" aria-label="Email address" required><button class="btn btn-gold btn-sm" type="submit" aria-label="Subscribe">${ic("arrow")}</button></form><p class="small" id="nlMsg" style="margin-top:8px;color:var(--mute)"></p></div></div>
  <div class="ft-bot"><span>© 2026 Aurelia Dental Studio. All rights reserved. · Contact details shown are samples from the design.</span><nav><a href="#privacy">Privacy Policy</a><a href="#terms">Terms and Conditions</a><a href="#cookies">Cookies</a><a href="#accessibility">Accessibility</a><a href="#sitemap">Sitemap</a><a href="#admin">Admin</a></nav></div></div></footer>
  <a class="wa-float" href="${waHref()}" aria-label="Chat on WhatsApp">${ic("wa")}</a>
  <nav class="mbar" aria-label="Quick actions"><a href="${telHref()}">${ic("phone")} Call</a><a href="${waHref()}">${ic("wa")} WhatsApp</a><a class="btn-gold" href="#book">${ic("cal")} Book Appointment</a></nav>`;
  $("#burger").onclick=()=>{document.body.classList.add("nav-open");$("#burger").setAttribute("aria-expanded","true")};
  onScroll();
}

/* ============ PAGES ============ */
const pages={};
pages.home=()=>{
  const sig=["dental-implants","teeth-whitening","clear-aligners","dental-veneers","smile-makeover"].map((s,i)=>{const t=TB[s];return `<article class="scard reveal d${i%4}">${pic(t.img,t.n)}<div class="sb"><h3><a class="stretch" href="#t-${t.s}">${t.n}</a></h3><p>${TAG[s]}</p><span class="link">Learn More ${ic("arrow")}</span></div></article>`}).join("")+`<article class="scard reveal d1">${pic("cosmetic","Cosmetic Dentistry")}<div class="sb"><h3><a class="stretch" href="#treatments-cosmetic">Cosmetic Dentistry</a></h3><p>Enhance your smile.</p><span class="link">Learn More ${ic("arrow")}</span></div></article>`;
  return `<section class="hero" id="hero"><div class="hero-grid">
  <div class="hero-copy"><div class="eyebrow reveal">PREMIUM DENTAL CARE</div><h1 class="reveal d1">Redefine Your Smile Story.</h1><p class="lead reveal d2">Modern dentistry. Lasting results.<br>A healthier, more confident you.</p><div class="hero-cta reveal d3"><a class="btn btn-gold" href="#book">Book Appointment ${ic("arrow")}</a><button class="play-btn" data-story><span>${ic("play")}</span>Watch Our Story</button></div></div>
  <div class="stage pre" id="stage"><div class="tilt"><img class="hposter" src="${BASE}assets/img/tooth-poster.jpg" alt=""><video class="hv" muted loop playsinline preload="auto" poster="${BASE}assets/img/tooth-poster.jpg" aria-label="A white ceramic tooth turning inside gold orbital rings"><source src="${BASE}assets/img/tooth.mp4" type="video/mp4"></video></div><div class="hint"><span class="dot"></span>Move to explore</div></div></div></section>
  <section class="trust"><div class="wrap trust-row">
   <div><span class="ring">${ic("star")}</span><div><b>${CFG.googleRating?esc(CFG.googleRating)+" Google Rating":"Google Rating"}</b><span>${CFG.googleCount?esc(CFG.googleCount)+" verified reviews":"Verified once connected"}</span></div></div>
   <div><span class="ring">${ic("user")}</span><div><b>Experienced Dental Team</b><span>Qualified clinicians</span></div></div>
   <div><span class="ring">${ic("chip")}</span><div><b>Advanced Technology</b><span>Digital scans &amp; planning</span></div></div>
   <div><span class="ring">${ic("shield")}</span><div><b>Patient-First Care</b><span>Your comfort, always</span></div></div></div></section>
  <section class="band sec-sig"><div class="wrap" style="max-width:1320px"><h2 class="ch reveal">Our Signature Treatments.</h2><div class="sig">${sig}</div></div></section>
  <section class="diff"><div class="diff-img reveal rv-img" data-wipe="l">${pic("studio","Aurelia Dental Studio treatment suite")}</div><div class="diff-txt"><div class="eyebrow reveal">THE AURELIA DIFFERENCE</div><h2 class="reveal d1">Exceptional Dentistry.<br>Extraordinary Care.</h2><div class="icons4 reveal d2">${[["user","Expert Dental Professionals"],["chip","Advanced Technology"],["plan","Personalized Treatment Plans"],["heart","Comfortable Environment"]].map(([i,n])=>`<div>${ic(i)}<span>${n}</span></div>`).join("")}</div><a class="btn btn-gold btn-sm reveal d3" href="#about">Learn More ${ic("arrow")}</a></div></section>
  <section class="duo"><div class="duo-l"><h2 class="ch reveal">Meet Our Expert Dentists</h2><div class="pgrid">${TEAM.map(pcard).join("")}</div></div>
  <div class="duo-r"><h2 class="reveal" style="text-align:center">Precision Meets Perfection.</h2><div class="chips reveal" data-filter="home" style="justify-content:center;margin:22px 0">${[["veneers","Veneers"],["whitening","Whitening"],["makeover","Makeovers"],["implants","Implants"],["aligners","Aligners"]].map(([k,n],i)=>`<button class="chip${i?"":" on"}" data-f="${k}">${n}</button>`).join("")}</div><div data-cases="home" class="reveal d1">${baSlider(CASES[0])}</div><div style="text-align:center;margin-top:24px"><a class="btn btn-gold btn-sm" href="#gallery">View Smile Gallery ${ic("arrow")}</a></div>${illusNote.replace('class="note"','class="note" style="justify-content:center;margin-top:16px"')}</div></section>
  <section class="band tight sec-tst"><div class="wrap" style="max-width:1320px"><h2 class="ch reveal" style="margin-bottom:36px">What Our Patients Say</h2>${reviewsBlock()}</div></section>
  <section class="exp"><div class="exp-strip">${["luxreception","room","lounge"].map((k,i)=>`<div class="reveal d${i}">${pic(k,["Reception","Treatment room","Patient lounge"][i])}</div>`).join("")}</div><div class="exp-txt reveal"><h2>Experience Our Modern Clinic</h2><p class="mute">Step into a calm, light-filled studio designed around your comfort.</p><a class="btn btn-line btn-sm" href="#about">Take a Virtual Tour ${ic("arrow")}</a></div></section>
  <section class="gband reveal" style="opacity:1;transform:none"><svg class="waves" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150C240 60 420 190 720 120S1200 30 1440 90" stroke="#D5AE65" stroke-opacity=".5" fill="none"/><path d="M0 170C300 90 480 200 760 140S1220 60 1440 120" stroke="#E8CB91" stroke-opacity=".25" fill="none"/></svg><svg class="gtooth" viewBox="0 0 24 24" aria-hidden="true"><path d="${TOOTH}" pathLength="120"/></svg><div class="wrap reveal"><h2>Where Modern Dentistry Meets Personalized Care.</h2><p>Book your appointment today and take the first step towards a healthier, more confident smile.</p><a class="btn btn-gold btn-sm" href="#book">Book Your Appointment ${ic("arrow")}</a></div></section>
  <section class="band tight"><div class="wrap tri" style="max-width:1320px">
   <div><h3 class="th">Frequently Asked Questions</h3><div class="faq mini">${homeFaq().map(([q,a])=>`<details><summary>${q}<span class="pm">${ic("plus")}</span></summary><div class="ans">${a}</div></details>`).join("")}</div></div>
   <div><h3 class="th">Latest Dental Insights</h3><div class="ins">${[POSTS[3],POSTS[1],POSTS[5]].map(p=>`<a class="icard" href="#post-${p.s}">${pic(p.img,p.t)}<div><b>${p.t}</b><span>Read More ${ic("arrow")}</span></div></a>`).join("")}</div></div>
   <div><h3 class="th">Find Us Here</h3><div class="findus"><div class="row">${ic("pin")}<span>${P("address")}</span></div><div class="row">${ic("clock")}<span>${hoursRows().map(([d,h])=>`${esc(d)}: ${esc(h||"")}`).join("<br>")}</span></div><div class="row">${ic("phone")}<a href="${telHref()}">${P("phoneDisplay")}</a></div><a class="btn btn-line btn-sm" href="${dirHref()}">Get Directions ${ic("arrow")}</a></div><div class="minimap">${mapArt()}</div></div>
  </div></section>`;
};
const homeFaq=()=>[["What treatments do you provide?",`We offer cosmetic, restorative, orthodontic, general and specialized dentistry — from checkups and cleaning to implants, veneers and clear aligners. See the full list on our <a href="#treatments" style="color:var(--champ)">Treatments page</a>.`],["How do I schedule an appointment?",`Request an appointment online in a few steps, call us on ${P("phoneDisplay")}, or message us on WhatsApp. Online requests are confirmed by our team.`],["Do you provide dental implants?",TB["dental-implants"].faq[0][1]],["How long does teeth whitening take?",TB["teeth-whitening"].faq[0][1]],["Where is your clinic located?",`We're at ${P("address")}. <a href="${dirHref()}" style="color:var(--champ)">Get directions</a>.`]];
function locationBlock(){
  return `<div class="wrap"><div class="sec-head"><div><div class="kicker reveal">Visit us</div><h2 class="reveal d1">Find the Studio.</h2></div></div><div class="loc"><div class="info reveal"><div class="row">${ic("pin")}<div><b>Address</b><span class="mute">${P("address")}</span></div></div><div class="row">${ic("clock")}<div style="flex:1"><b>Opening hours</b><div class="hours">${hoursRows().map(([d,h])=>`<span>${esc(d)}</span><span>${esc(h||"")}</span>`).join("")}</div>${isPh("hours")?`<p class="small mute" style="margin:8px 0 0"><span class="ph">Sample hours</span> — edit in settings</p>`:""}</div></div><div class="row">${ic("phone")}<div><b>Phone</b><a href="${telHref()}" class="mute">${P("phoneDisplay")}</a></div></div><div class="row">${ic("mail")}<div><b>Email</b><a href="mailto:${esc(CFG.email)}" class="mute">${P("email")}</a></div></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-gold btn-sm" href="${dirHref()}">${ic("pin")} Get Directions</a><a class="btn btn-line btn-sm" href="${waHref()}">${ic("wa")} WhatsApp</a></div></div><div class="map reveal d1">${mapArt()}<span class="cap">Google Maps embed loads here in production</span></div></div></div>`;
}
pages.about=()=>`${pageHero([["About Us"]],"Our story","Dentistry, <em>Considered.</em>","A studio built around one belief: exceptional dentistry should feel as calm and considered as it looks.")}
 <section class="band"><div class="wrap split"><div><div class="kicker reveal">Our story</div><h2 class="reveal d1">A Different Kind of Dental Studio.</h2><p class="lead reveal d2" style="margin-top:20px">Aurelia was created for people who want more than a quick appointment — time to talk, clear explanations, and care that respects both health and appearance.</p><p class="mute reveal d3"><span class="ph">Add your founding story</span> — who started the clinic, when, and why. Keep every date and detail factual.</p></div><div class="scene reveal d1" style="aspect-ratio:5/4">${pic("reception","Aurelia reception")}</div></div></section>
 <section class="band alt"><div class="wrap"><div class="cols2">${[["Our philosophy","Health first, beauty that lasts. We favour conservative, evidence-based options and explain every alternative — including doing nothing."],["Mission & vision","Our mission is to make premium, transparent dentistry feel personal. Our vision is a clinic patients recommend because of how they were treated, not just the result."]].map(([a,b],i)=>`<div class="panel reveal d${i}"><div class="kicker">${a}</div><p class="lead" style="color:var(--ink)">${b}</p></div>`).join("")}</div></div></section>
 <section class="band"><div class="wrap split"><div class="scene reveal" style="aspect-ratio:5/4">${pic("equipment","Digital intraoral scanner")}</div><div><div class="kicker reveal">Modern dental technology</div><h2 class="reveal d1">See More. Plan Better.</h2><ul class="feat-list">${[["chip","Digital intraoral scanning","Detailed 3D records without messy impressions — list your actual equipment."],["image","Digital imaging","X-rays and 3D imaging when clinically indicated."],["smile","Digital smile planning","Preview proposed cosmetic changes before treatment."]].map(([i,a,b])=>`<li class="reveal">${ic(i)}<div><b>${a}</b><span>${b}</span></div></li>`).join("")}</ul></div></div></section>
 <section class="band alt"><div class="wrap"><div class="sec-head"><div><div class="kicker reveal">Inside the studio</div><h2 class="reveal d1">Clinic Interior Gallery.</h2></div><div class="sc-nav"><button class="ico-btn" data-sc="-1" aria-label="Previous">${ic("left")}</button><button class="ico-btn" data-sc="1" aria-label="Next">${ic("right")}</button></div></div>${clinicGallery()}</div></section>
 <section class="band"><div class="wrap"><div class="sec-head"><div><div class="kicker reveal">The team</div><h2 class="reveal d1">Meet Our Dentists.</h2></div><a class="btn btn-line" href="#team">All dentist profiles ${ic("arrow")}</a></div><div class="pgrid">${TEAM.map(pcard).join("")}</div></div></section>
 <section class="band alt"><div class="wrap"><div class="kicker reveal">Professional credentials</div><h2 class="reveal d1" style="margin-bottom:40px">Verified, Never Assumed.</h2><div class="blist">${[["shield","Professional registration","Add registration body and numbers for each clinician."],["award","Professional memberships","Add memberships that can be verified."],["check","Accreditations & standards","Add clinic accreditations and inspections."],["plan","Continuing education","Add verified courses and certifications."]].map(([i,a,b],n)=>`<div class="reveal d${n}">${ic(i)}<div><b>${a}</b><p class="mute small" style="margin:4px 0 0"><span class="ph">${b}</span></p></div></div>`).join("")}</div></div></section>
 <section class="band"><div class="wrap split"><div><div class="kicker reveal">Patient-first approach</div><h2 class="reveal d1">Your Pace. Your Choices.</h2></div><ul class="feat-list" style="margin:0">${[["user","Listening first","Every consultation starts with what matters to you."],["plan","Clear options and costs","Written treatment plans with alternatives and fees explained before you commit."],["heart","Comfort throughout","Ask for breaks, explanations or a slower pace at any time."]].map(([i,a,b])=>`<li class="reveal">${ic(i)}<div><b>${a}</b><span>${b}</span></div></li>`).join("")}</ul></div></section>
 <section class="band alt"><div class="wrap"><div class="kicker reveal">Testimonials</div><h2 class="reveal d1" style="margin-bottom:40px">What Patients Say.</h2>${reviewsBlock()}</div></section>${ctaBand()}`;
pages.treatments=cat=>{
  return `${pageHero([["Treatments"]],"Treatment directory","Every Treatment, <em>Refined.</em>","Seventeen treatments across five disciplines — each planned around your health, goals and comfort.")}
  <section class="band"><div class="wrap"><div class="chips" style="margin-bottom:44px" data-tfilter>${[["all","All treatments"],...CATS.map(c=>[c.k,c.n])].map(([k,n])=>`<button class="chip${(cat||"all")===k?" on":""}" data-f="${k}">${n}</button>`).join("")}</div><div id="tlist">${tlist(cat||"all")}</div></div></section>${ctaBand("Not Sure Which Treatment?","A consultation is the best place to start. We'll explain every option.")}`;
};
const tlist=cat=>CATS.filter(c=>cat==="all"||c.k===cat).map(c=>`<div style="margin-bottom:64px"><div class="sec-head" style="margin-bottom:28px"><div><h2 style="font-size:clamp(30px,3vw,42px)"><a href="#category-${c.k}">${c.n}</a></h2><p class="mute" style="margin:8px 0 0">${c.d}</p></div><a class="link" href="#book">Book a consultation ${ic("arrow")}</a></div><div class="tgrid">${T.filter(t=>t.c===c.k).map(tcard).join("")}</div></div>`).join("");
pages.treatment=s=>{
  const t=TB[s];if(!t)return null;const cat=CATS.find(c=>c.k===t.c);const doc=TEAM.find(m=>m.cats.includes(t.c));const cs=CASES.filter(c=>c.g===t.g);
  return `<section class="phero"><div class="wrap">${breadcrumbs([["Treatments","treatments"],[t.n]])}<div class="thero"><div><div class="kicker">${cat.n}</div><h1>${t.n}</h1><p class="lead">${t.d}</p><div class="hero-cta" style="margin-top:30px"><a class="btn btn-gold" href="#book-${t.s}">Book Appointment ${ic("arrow")}</a><a class="btn btn-line" href="${waHref()}">${ic("wa")} Ask a question</a></div></div>${pic(t.img,t.n)}</div></div></section>
  <section class="band"><div class="wrap split" style="align-items:start"><div><div class="kicker reveal">Introduction</div><h2 class="reveal d1">About ${t.n.toLowerCase()}.</h2></div><p class="lead reveal d2" style="color:#d9d4c8">${t.intro}</p></div></section>
  <section class="band alt tight"><div class="wrap"><div class="kicker reveal">Benefits</div><div class="blist" style="margin-top:20px">${t.ben.map((b,i)=>`<div class="reveal d${i%4}">${ic("check")}<span>${b}</span></div>`).join("")}</div></div></section>
  <section class="band"><div class="wrap cols2"><div class="panel reveal"><div class="kicker">Who is a suitable candidate?</div><ul>${t.who.map(w=>`<li>${ic("user")}${w}</li>`).join("")}</ul><p class="small mute" style="margin:16px 0 0">Suitability is confirmed only after an examination.</p></div><div class="panel reveal d1"><div class="kicker">Problems addressed</div><ul>${t.prob.map(w=>`<li>${ic("check")}${w}</li>`).join("")}</ul></div></div></section>
  <section class="band alt"><div class="wrap"><div class="kicker reveal">Treatment procedure</div><h2 class="reveal d1" style="margin-bottom:44px">Step by Step.</h2><div class="timeline">${t.steps.map(([a,b],i)=>`<div class="reveal d${i}"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div></div></section>
  <section class="band"><div class="wrap split" style="align-items:start"><div class="panel reveal"><div class="kicker">Recovery &amp; aftercare</div><ul>${t.after.map(w=>`<li>${ic("heart")}${w}</li>`).join("")}</ul><p class="small mute" style="margin:16px 0 0">Your dentist will give aftercare instructions specific to you.</p></div><div class="pcard reveal d1" style="display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)"><div class="portrait" style="aspect-ratio:auto"><img src="${BASE}assets/img/${doc.img}.jpg" alt="Portrait of ${doc.name}" loading="lazy"></div><div class="pb"><div class="role">Your clinician · sample profile</div><h3>${doc.name}</h3><p class="mute small" style="margin-top:10px">${doc.role} · ${doc.spec}</p><a class="link" href="#team-${doc.s}">View profile ${ic("arrow")}</a></div></div></div></section>
  ${cs.length?`<section class="band alt"><div class="wrap"><div class="kicker reveal">Before &amp; after</div><h2 class="reveal d1" style="margin-bottom:36px">Example Case.</h2><div class="cgrid">${cs.map(caseCard).join("")}</div>${illusNote}</div></section>`:""}
  <section class="band"><div class="wrap"><div class="kicker reveal">FAQs</div><h2 class="reveal d1" style="margin-bottom:30px">Common Questions.</h2>${faqList(t.faq)}</div></section>
  <section class="band alt"><div class="wrap"><div class="kicker reveal">Related treatments</div><h2 class="reveal d1" style="margin-bottom:36px">You May Also Consider.</h2><div class="tgrid">${t.rel.map((r,i)=>tcard(TB[r],i)).join("")}</div></div></section>
  <section class="band"><div class="wrap"><div class="kicker reveal">Patient testimonials</div><h2 class="reveal d1" style="margin-bottom:36px">From Our Patients.</h2>${reviewsBlock()}</div></section>
  ${ctaBand(`Begin Your ${t.n} Journey.`,"Book a consultation to find out whether this treatment is right for you.").replace('href="#book"',`href="#book-${t.s}"`)}`;
};
pages.team=s=>{if(!s)return pages.teamList();const m=TEAM.find(x=>x.s===s);if(!m)return null;
 return `<section class="phero"><div class="wrap">${breadcrumbs([["About Us","about"],["Our Dentists","team"],[m.name]])}<div class="thero"><div><div class="kicker">${m.role}</div><h1>${m.name}</h1><p class="lead">${m.qual} · ${m.spec}</p><p style="margin-top:18px;color:#d9d4c8;max-width:52ch">${m.short}</p><div class="hero-cta" style="margin-top:28px"><a class="btn btn-gold" href="#book-with-${m.s}">Book with ${m.name.split(" ").slice(0,2).join(" ")} ${ic("arrow")}</a><a class="btn btn-line" href="#team">All dentists</a></div></div><div class="dimg" style="max-width:440px;justify-self:end;width:100%"><img src="${BASE}assets/img/${m.img}.jpg" alt="Portrait of ${m.name}"><span class="sample">Sample profile</span></div></div></div></section>
 <section class="band"><div class="wrap split" style="align-items:start"><div><div class="kicker">Biography</div><h2>About ${m.name.split(" ").slice(1).join(" ")}.</h2><p class="quote">${m.approach}</p></div><div class="prose">${m.bio.map(p=>`<p>${p}</p>`).join("")}<p class="small mute">Sample biography written for the prototype — replace with the dentist's verified background before launch.</p></div></div></section>
 <section class="band alt"><div class="wrap cols2"><div class="panel"><div class="kicker">Specialty &amp; clinical focus</div><h3 style="margin-bottom:6px">${m.spec}</h3><ul>${m.focus.map(f=>`<li>${ic("check")}${f}</li>`).join("")}</ul></div><div class="panel"><div class="kicker">Education &amp; credentials</div><ul><li>${ic("award")}${m.qual}</li><li>${ic("award")}<span class="ph">Undergraduate degree (BDS) and institution — add</span></li><li>${ic("shield")}<span class="ph">Dental council registration number — add</span></li><li>${ic("plan")}<span class="ph">Professional memberships — add</span></li><li>${ic("clock")}<span class="ph">Verified years in practice — add</span></li><li>${ic("user")}<span class="ph">Languages spoken — add</span></li></ul></div></div></section>
 <section class="band"><div class="wrap"><div class="kicker">Treatments</div><h2 style="margin-bottom:36px">Treatments ${m.name.split(" ").slice(0,2).join(" ")} Provides.</h2><div class="tgrid">${m.treat.map((t,i)=>tcard(TB[t],i)).join("")}</div></div></section>
 <section class="band alt"><div class="wrap"><div class="kicker">The rest of the team</div><h2 style="margin-bottom:36px">Meet Our Other Dentists.</h2><div class="pgrid" style="grid-template-columns:repeat(2,minmax(0,1fr));max-width:820px">${TEAM.filter(x=>x!==m).map((x,i)=>pcard(x,i)).join("")}</div></div></section>${ctaBand()}`};
pages.teamList=()=>`${pageHero([["About Us","about"],["Our Dentists"]],"Our dentists","Specialists Who <em>Listen.</em>","Three clinicians, three specialties — one shared commitment to careful, conservative dentistry.")}
 <section class="band" style="padding-top:20px"><div class="wrap">${TEAM.map(m=>`<div class="drow"><div class="dimg"><img src="${BASE}assets/img/${m.img}.jpg" alt="Portrait of ${m.name}" loading="lazy"><span class="sample">Sample profile</span></div><div><div class="kicker">${m.role}</div><h2>${m.name}</h2><p class="mute" style="margin:10px 0 18px">${m.qual} · <b style="color:var(--champ);font-weight:600">${m.spec}</b></p><p style="color:#d9d4c8;max-width:58ch">${m.bio[0]}</p><div class="chips links" style="margin:22px 0 26px">${m.treat.slice(0,4).map(t=>`<a class="chip" href="#t-${t}">${TB[t].n}</a>`).join("")}</div><div class="hero-cta"><a class="btn btn-gold btn-sm" href="#team-${m.s}">Read full bio ${ic("arrow")}</a><a class="btn btn-line btn-sm" href="#book-with-${m.s}">Book with ${m.name.split(" ")[1]}</a></div></div></div>`).join("")}</div></section>
 <section class="band alt"><div class="wrap split"><div class="scene" style="aspect-ratio:4/3">${pic("team","The Aurelia clinical team")}</div><div><div class="kicker">Clinical support</div><h2>A Team Behind Every Smile.</h2><p class="lead" style="margin-top:18px">Our dentists work alongside hygienists, dental nurses and patient coordinators who keep every visit calm, punctual and well explained.</p><p class="small mute"><span class="ph">Add support team members and roles</span></p></div></div></section>${ctaBand()}`;

/* ---- additional pages ---- */
const simpleFaqs={General:[["Are you accepting new patients?","Yes. You can request a new-patient consultation online, by phone or on WhatsApp."],["Do you see children?","Yes — we welcome children from their first tooth. See Pediatric Dentistry for details."],["Where are you located?",`At ${P("address")}.`]],Appointments:[["How do I book?","Use the online request form, call, or message us on WhatsApp. Online requests are confirmed by our team."],["Can I choose my dentist?","Yes — you can select a preferred dentist when you request an appointment."],["What if I need to cancel?","Please let us know as early as possible so we can offer the time to another patient. Add your cancellation policy here."]],Payments:[["Will I know the cost before treatment?","Yes. You'll receive a written treatment plan with fees before any treatment begins."],["Which payment methods do you accept?","Add the payment methods you accept (for example cards, UPI and cash)."],["Do you accept dental insurance?","Add details of insurers you work with, or how patients can claim."]]};
pages.faqPage=()=>`${pageHero([["FAQs"]],"Questions & answers","Frequently Asked <em>Questions.</em>","Everything patients usually ask — grouped so you can find it quickly.")}
 <section class="band"><div class="wrap" style="max-width:980px">${Object.entries(simpleFaqs).map(([g,list])=>`<h2 style="font-size:clamp(28px,3vw,38px);margin:10px 0 18px">${g}</h2>${faqList(list)}<div style="height:50px"></div>`).join("")}<h2 style="font-size:clamp(28px,3vw,38px);margin:10px 0 18px">Treatments</h2>${faqList(T.slice(0,10).map(t=>t.faq[0]))}</div></section>${ctaBand()}`;
pages.technology=()=>`${pageHero([["About Us","about"],["Technology"]],"Modern dental technology","See More. <em>Plan Better.</em>","Digital tools help us diagnose clearly, explain visually and plan precisely.")}
 <section class="band" style="padding-top:20px"><div class="wrap">${[["equipment","Digital intraoral scanning","Detailed 3D scans of your teeth replace most traditional impressions — quicker, more comfortable and easier to share with you on screen.",["Comfortable alternative to impression trays","Used for crowns, aligners and smile design","Lets you see your own teeth in 3D"]],["xray","Digital imaging","Digital X-rays and 3D imaging help us assess teeth, roots and bone when clinically needed, and appear instantly on screen so we can talk you through them.",["Taken only when clinically justified","Instant images to review together","Essential for implant planning"]],["shade","Digital smile design","Photographs, scans and design software let us plan proportions and shade — and show you a proposed result before any irreversible step.",["Preview cosmetic changes first","Trial mock-ups where suitable","Plans shared with you to take home"]],["kit","Sterilisation & hygiene","Instruments are cleaned, sterilised and tracked according to strict infection-control protocols for every patient.",["Single-use items where appropriate","Documented sterilisation cycles","Regular audit of procedures"]]].map(([img,h,p,l])=>`<div class="drow"><div class="dimg" style="aspect-ratio:4/3">${pic(img,h)}</div><div><h2>${h}</h2><p class="lead" style="margin:16px 0">${p}</p><ul class="feat-list" style="margin-top:10px">${l.map(x=>`<li>${ic("check")}<div><span style="color:#d9d4c8">${x}</span></div></li>`).join("")}</ul></div></div>`).join("")}<p class="note">${ic("info")} List only the equipment your clinic actually uses before launch.</p></div></section>${ctaBand()}`;
const TOUR=[["luxreception","Reception"],["lounge","Patient lounge"],["room","Treatment suite"],["studio","Consultation"],["reception","Front desk"],["equipment","Digital scanner"],["room2","Treatment room"],["lounge2","Waiting area"],["team","Team planning"],["building","Our building"]];
pages.tour=()=>`${pageHero([["About Us","about"],["Clinic Tour"]],"Clinic tour","Step Inside <em>Aurelia.</em>","Light-filled rooms, quiet suites and thoughtful details — designed around your comfort.")}
 <section class="band"><div class="wrap"><div class="masonry">${TOUR.map(([k,n],i)=>`<figure data-tour="${i}"><img src="${BASE}assets/img/${k}.jpg" alt="${n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join("")}</div></div></section>${ctaBand("Come and See for Yourself.","Book a consultation and we'll show you around.")}`;
pages.newPatients=()=>`${pageHero([["Patients"],["New Patients"]],"New patients","Welcome to <em>Aurelia.</em>","What to expect at your first visit, and how to prepare.")}
 <section class="band"><div class="wrap"><div class="kicker">Your first visit</div><h2 style="margin-bottom:44px">Four Simple Steps.</h2><div class="timeline">${[["Request","Book online, call or WhatsApp. We'll confirm a time that suits you."],["Welcome","Arrive a few minutes early to complete your medical history with our coordinator."],["Consultation","A thorough examination, imaging if needed, and an unhurried conversation about your goals."],["Your plan","A clear written plan with options, timelines and fees — no pressure to decide on the day."]].map(([a,b])=>`<div class="reveal"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div></div></section>
 <section class="band alt"><div class="wrap cols2"><div class="panel"><div class="kicker">What to bring</div><ul>${["Photo ID","A list of current medications and allergies","Previous dental X-rays or records, if you have them","Insurance details, if applicable","Any questions you'd like to ask"].map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul></div><div class="panel"><div class="kicker">Good to know</div><ul>${["Let us know if you feel anxious — we'll go at your pace","Tell us about any medical conditions or pregnancy","Children should attend with a parent or guardian","Please arrive 10 minutes before your appointment"].map(x=>`<li>${ic("heart")}${x}</li>`).join("")}</ul><p class="small mute" style="margin:14px 0 0"><span class="ph">Add downloadable new-patient forms</span></p></div></div></section>${ctaBand("Ready for Your First Visit?","Request a new-patient consultation in under a minute.")}`;
pages.fees=()=>`${pageHero([["Patients"],["Fees & Payment"]],"Fees & payment","Clear Fees. <em>No Surprises.</em>","You'll always receive a written estimate before treatment begins.")}
 <section class="band"><div class="wrap split" style="align-items:start"><div><div class="kicker">How pricing works</div><h2>Every Plan Is Personal.</h2><p class="lead" style="margin-top:18px">Fees depend on your clinical needs, materials and the number of visits. After your consultation we give you a written plan with itemised costs and alternatives.</p></div><div class="panel"><table class="ptable"><thead><tr><th>Treatment</th><th style="text-align:right">Fee</th></tr></thead><tbody>${["dental-checkups","professional-cleaning","teeth-whitening","fillings","root-canal","crowns","dental-implants","clear-aligners","dental-veneers"].map(t=>`<tr><td><a href="#t-${t}">${TB[t].n}</a></td><td><span class="ph" title="Add your fee">On consultation</span></td></tr>`).join("")}</tbody></table><p class="small mute" style="margin:14px 0 0">Add “from” prices only if you are happy to publish them. Prices are never invented here.</p></div></div></section>
 <section class="band alt"><div class="wrap cols2"><div class="panel"><div class="kicker">Payment methods</div><p class="mute"><span class="ph">Add accepted methods — e.g. cards, UPI, net banking, cash</span></p></div><div class="panel"><div class="kicker">Insurance &amp; payment plans</div><p class="mute"><span class="ph">Add insurers you work with and any staged-payment options</span></p></div></div></section>${ctaBand()}`;
pages.emergency=()=>`${pageHero([["Patients"],["Emergency Care"]],"Emergency dental care","Help When You <em>Need It.</em>","If you're in pain or have had an injury, call us — we'll advise you and, where possible, see you the same day.")}
 <section class="band"><div class="wrap split" style="align-items:start"><div class="alert-card"><div class="kicker" style="color:#e9a397">Call us now</div><h2 style="font-size:clamp(30px,3vw,40px)">Emergency line</h2><a class="btn btn-gold" style="margin:20px 0" href="tel:${esc(CFG.emergency.replace(/[^\d+]/g,""))}">${ic("phone")} ${P("emergency")}</a><p class="small mute" style="margin:0">If you have difficulty breathing or swallowing, or swelling spreading to your eye or neck, contact your local emergency services immediately.</p></div>
 <div>${faqList([["Knocked-out adult tooth","Hold the tooth by the crown (the white part), not the root. If dirty, rinse briefly in milk or clean water. If you can, gently place it back in the socket and bite on a clean cloth; otherwise keep it in milk. Call us straight away — time matters."],["Severe toothache","Rinse with warm water and gently floss to remove trapped food. Take over-the-counter pain relief as directed on the packet. Avoid placing aspirin on the gum. Call us for an urgent appointment."],["Broken or chipped tooth","Rinse your mouth and keep any fragments. Use a cold compress on the cheek to reduce swelling and call us."],["Facial swelling","Swelling can indicate infection. Call us promptly; seek emergency care immediately if swelling affects breathing, swallowing or your eye."],["Lost filling or crown","Keep the crown safe and avoid chewing on that side. Call us to arrange a visit."]])}<p class="small mute">General first-aid information only — please call us for advice specific to you.</p></div></div></section>${ctaBand()}`;
pages.aftercare=()=>`${pageHero([["Patients"],["Aftercare"]],"Aftercare","Caring for Your <em>Results.</em>","General aftercare for common treatments. Your dentist will always give you instructions specific to you.")}
 <section class="band"><div class="wrap" style="max-width:980px">${faqList(T.map(t=>[t.n,`<ul style="margin:0;padding-left:18px">${t.after.map(a=>`<li style="margin-bottom:6px">${a}</li>`).join("")}</ul><a class="link" href="#t-${t.s}" style="margin-top:10px">About ${t.n.toLowerCase()} ${ic("arrow")}</a>`]))}<p class="note" style="margin-top:30px">${ic("phone")} Concerned after treatment? Call ${P("phoneDisplay")}.</p></div></section>`;
pages.careers=()=>`${pageHero([["About Us","about"],["Careers"]],"Careers","Join the <em>Aurelia</em> Team.","We're always glad to hear from dentists, hygienists, nurses and coordinators who share our standards.")}
 <section class="band"><div class="wrap split"><div class="scene" style="aspect-ratio:4/3">${pic("team","Aurelia team at work")}</div><div><div class="kicker">Why Aurelia</div><ul class="feat-list" style="margin-top:0">${[["award","Clinical excellence","Time to do careful work, with modern equipment."],["plan","Learning culture","Case reviews and support for continuing education."],["heart","Calm workplace","Considered schedules and a respectful team."]].map(([i,a,b])=>`<li>${ic(i)}<div><b>${a}</b><span>${b}</span></div></li>`).join("")}</ul></div></div></section>
 <section class="band alt"><div class="wrap" style="max-width:820px"><div class="kicker">Open roles</div><div class="empty"><p style="margin:0 0 14px">No open roles are listed right now.</p><a class="btn btn-gold btn-sm" href="mailto:${esc(CFG.email)}?subject=Career%20enquiry">Send your CV ${ic("arrow")}</a><p class="small" style="margin:12px 0 0">${P("email")}</p></div></div></section>`;
pages.assessment=()=>`${pageHero([["Patients"],["Smile Assessment"]],"Online smile assessment","Tell Us About <em>Your Smile.</em>","Share your goals and a few photos, and we'll suggest the best next step. This is not a diagnosis — an examination is always needed.")}
 <section class="band"><div class="wrap" style="max-width:900px"><form class="formcard" id="saForm" novalidate><h3 style="margin-bottom:16px">What would you like to improve?</h3><div class="checks">${["Colour / staining","Chipped or worn teeth","Gaps","Crowded or crooked teeth","Missing teeth","Gum appearance","Pain or sensitivity","Not sure"].map(c=>`<label><input type="checkbox" name="concern" value="${c}"> ${c}</label>`).join("")}</div>
 <div class="fgrid" style="margin-top:26px"><div class="field full"><label for="sa-goal">Your goals</label><textarea class="inp" id="sa-goal" name="goal" required minlength="10" placeholder="What would you love your smile to look and feel like?"></textarea><span class="em"></span></div>
 <div class="field full"><label>Smile photos (optional)</label><label class="upl" for="sa-files">${ic("image")}<br>Choose up to 3 photos — front smile, left and right</label><input type="file" id="sa-files" accept="image/*" multiple hidden><div class="thumbs" id="saThumbs"></div><span class="small mute">Prototype: photos stay on your device and are not uploaded.</span></div>
 <div class="field"><label for="sa-name">Name</label><input class="inp" id="sa-name" name="name" required minlength="2" autocomplete="name"><span class="em"></span></div><div class="field"><label for="sa-phone">Phone</label><input class="inp" id="sa-phone" name="phone" type="tel" required autocomplete="tel"><span class="em"></span></div><div class="field full"><label for="sa-email">Email</label><input class="inp" id="sa-email" name="email" type="email" required autocomplete="email"><span class="em"></span></div>
 <label class="check full"><input type="checkbox" name="consent" required> I agree to be contacted about my assessment, as described in the Privacy Policy.</label><span class="em full" id="e-consent-em" style="font-size:12.5px;color:#e39184"></span></div><button class="btn btn-gold" type="submit" style="margin-top:22px">Send my assessment ${ic("arrow")}</button></form></div></section>`;
pages.category=k=>{const c=CATS.find(x=>x.k===k);if(!c)return null;const list=T.filter(t=>t.c===k);const hero={cosmetic:"makeover",restorative:"implants",orthodontics:"aligners",general:"checkups",specialized:"rootcanal"}[k];const doc=TEAM.find(m=>m.cats.includes(k));
 return `<section class="phero"><div class="wrap">${breadcrumbs([["Treatments","treatments"],[c.n]])}<div class="thero"><div><div class="kicker">Treatment category</div><h1>${c.n}</h1><p class="lead">${c.d} ${list.length} treatments, each planned around your health and goals.</p><div class="hero-cta" style="margin-top:28px"><a class="btn btn-gold" href="#book">Book a consultation ${ic("arrow")}</a><a class="btn btn-line" href="#team-${doc.s}">Meet ${doc.name}</a></div></div>${pic(hero,c.n)}</div></div></section>
 <section class="band"><div class="wrap"><h2 style="margin-bottom:36px">${c.n} Treatments.</h2><div class="tgrid">${list.map(tcard).join("")}</div></div></section>
 <section class="band alt"><div class="wrap"><div class="kicker">Questions</div><h2 style="margin-bottom:30px">${c.n} FAQs.</h2>${faqList(list.flatMap(t=>t.faq).slice(0,6))}</div></section>${ctaBand()}`};
pages.sitemap=()=>`${pageHero([["Sitemap"]],"Sitemap","Every Page, <em>One Place.</em>","")}
 <section class="band"><div class="wrap sitemap">${[["Main",[["Home","home"],["About Us","about"],["Our Dentists","team"],["Technology","technology"],["Clinic Tour","tour"],["Smile Gallery","gallery"],["Reviews","reviews"],["Blog","blog"],["Contact","contact"],["Careers","careers"]]],["Patients",[["Book Appointment","book"],["New Patients","new-patients"],["Fees & Payment","fees"],["Emergency Care","emergency"],["Aftercare","aftercare"],["FAQs","faq"],["Smile Assessment","smile-assessment"]]],["Dentists",TEAM.map(m=>[m.name,"team-"+m.s])],["Treatment categories",CATS.map(c=>[c.n,"category-"+c.k])],["Treatments",T.map(t=>[t.n,"t-"+t.s])],["Gallery cases",CASES.map(c=>[c.t,c.id])],["Articles",POSTS.map(p=>[p.t,"post-"+p.s])],["Legal",[["Privacy Policy","privacy"],["Terms and Conditions","terms"],["Cookie Policy","cookies"],["Accessibility","accessibility"]]]].map(([h,l])=>`<section><h3>${h}</h3>${l.map(([n,r])=>`<a href="#${r}">${esc(n)}</a>`).join("")}</section>`).join("")}</div></section>`;
pages.gallery=()=>`${pageHero([["Smile Gallery"]],"Smile gallery","Precision Meets <em>Perfection.</em>","Explore transformations by treatment. Drag the handle to compare before and after.")}
 <section class="band"><div class="wrap"><div class="disclaim reveal" style="margin-bottom:36px">${ic("info")}<span><b style="color:var(--ink)">Clinical results disclaimer.</b> Results vary from person to person and depend on individual circumstances. The cases shown are illustrative placeholders; real cases will only be published with documented patient consent.</span></div><div class="chips" style="margin-bottom:36px" data-filter="gallery">${[["all","All"],...GCATS].map(([k,n],i)=>`<button class="chip${i?"":" on"}" data-f="${k}">${n}</button>`).join("")}</div><div class="cgrid" data-cases="gallery">${CASES.map(caseCard).join("")}</div></div></section>${ctaBand()}`;
pages.case=id=>{const c=CASES.find(x=>x.id===id);if(!c)return null;const t=TB[c.tr];
 return `<section class="phero"><div class="wrap">${breadcrumbs([["Smile Gallery","gallery"],[c.t]])}<div class="kicker">${GCATS.find(g=>g[0]===c.g)[1]}</div><h1>${c.t}</h1></div></section><section class="band"><div class="wrap split" style="align-items:start"><div class="reveal">${baSlider(c)}${illusNote}</div><div class="panel reveal d1"><div class="kicker">Case study</div><div class="summary"><div><span>Treatment</span><b><a href="#t-${t.s}" style="color:var(--champ)">${t.n}</a></b></div><div><span>Concern</span><b>${c.t}</b></div><div><span>Duration</span><b><span class="ph">To add</span></b></div><div><span>Clinician</span><b><span class="ph">To add</span></b></div><div><span>Consent</span><b><span class="ph">Record required</span></b></div></div><p class="mute small" style="margin-top:18px">Results vary. Case details are published only with documented consent.</p><a class="btn btn-gold" href="#book-${t.s}" style="margin-top:12px">Discuss this treatment ${ic("arrow")}</a></div></div></section>`};
pages.reviews=()=>`${pageHero([["Reviews"]],"Patient reviews","Trusted, <em>Verified.</em>","We publish genuine Google reviews only — never invented testimonials.")}
 <section class="band"><div class="wrap">${reviewsBlock(true)}</div></section>
 <section class="band alt"><div class="wrap split" style="align-items:start"><div><div class="kicker reveal">Patient feedback</div><h2 class="reveal d1">Tell Us How We Did.</h2><p class="lead reveal d2" style="margin-top:18px">Private feedback goes straight to our team. To share publicly, please leave a Google review.</p></div><form class="formcard reveal d1" id="fbForm" novalidate><div class="fgrid"><div class="field"><label for="fb-name">Name (optional)</label><input class="inp" id="fb-name" name="name" autocomplete="name"></div><div class="field"><label for="fb-rate">Overall experience</label><select class="inp" id="fb-rate" name="rating" required><option value="">Choose…</option><option>Excellent</option><option>Good</option><option>Average</option><option>Poor</option></select><span class="em"></span></div><div class="field full"><label for="fb-msg">Your feedback</label><textarea class="inp" id="fb-msg" name="message" required minlength="10"></textarea><span class="em"></span></div></div><button class="btn btn-gold" type="submit" style="margin-top:22px">Send feedback ${ic("arrow")}</button></form></div></section>${ctaBand()}`;
pages.blog=()=>{const f=POSTS[0];
 return `${pageHero([["Blog"]],"The Aurelia journal","Notes on <em>Healthy</em> Smiles.","Clear, practical guidance from our clinical team.")}
 <section class="band"><div class="wrap"><article class="bfeat reveal"><div class="bimg">${pic(f.img,f.t)}</div><div><div class="bmeta"><b>Featured · ${f.c}</b><span>${f.r} min read</span></div><h2 style="margin:16px 0"><a href="#post-${f.s}" class="stretch" style="position:static">${f.t}</a></h2><p class="lead">${f.ex}</p><a class="link" href="#post-${f.s}">Read article ${ic("arrow")}</a></div></article>
 <div class="tools" style="justify-content:space-between;align-items:center;margin-bottom:34px"><div class="chips" data-bfilter><button class="chip on" data-f="all">All</button>${BCATS.map(c=>`<button class="chip" data-f="${esc(c)}">${c}</button>`).join("")}</div><div style="position:relative;flex:1;max-width:300px;min-width:200px"><input class="inp" id="bsearch" type="search" placeholder="Search articles" aria-label="Search articles" style="padding-left:44px"><span style="position:absolute;left:14px;top:14px;color:var(--gold)">${ic("search")}</span></div></div>
 <div class="bgrid" id="blist"></div><div id="bpage" class="chips" style="justify-content:center;margin-top:44px"></div><p class="note" style="margin-top:30px;justify-content:center">${ic("info")} Sample articles for layout; review clinically before publishing.</p></div></section>${ctaBand()}`};
pages.post=s=>{const p=PB[s];if(!p)return null;const rel=POSTS.filter(x=>x.s!==s).slice(0,3);
 return `<section class="phero"><div class="wrap">${breadcrumbs([["Blog","blog"],[p.c]])}<div class="bmeta" style="margin-bottom:18px"><b>${p.c}</b><span>${p.r} min read</span><span>${p.date}</span></div><h1 style="max-width:20ch;font-size:clamp(40px,5vw,72px)">${p.t}</h1><p class="lead">${p.ex}</p><p class="small mute" style="margin-top:20px">By Aurelia Clinical Team · <span class="ph">Sample article</span></p></div></section>
 <section class="band"><div class="wrap"><div class="bimg reveal" style="aspect-ratio:21/8;border-radius:22px;overflow:hidden;border:1px solid var(--line2);margin-bottom:60px">${pic(p.img,p.t)}</div><div class="art"><aside class="toc"><b>Contents</b>${p.sec.map((x,i)=>`<button data-toc="sec${i}">${x[0]}</button>`).join("")}<div style="margin-top:26px"><b>Share</b><div style="display:flex;gap:8px"><button class="ico-btn" data-copy aria-label="Copy link">${ic("copy")}</button><a class="ico-btn" href="https://wa.me/?text=${encodeURIComponent(p.t)}" aria-label="Share on WhatsApp">${ic("wa")}</a><a class="ico-btn" href="https://www.facebook.com/sharer/sharer.php" aria-label="Share on Facebook">${ic("fb")}</a></div></div></aside>
 <div class="prose">${p.sec.map((x,i)=>`<h2 id="sec${i}">${x[0]}</h2><p>${x[1]}</p>`).join("")}<p class="small mute" style="margin-top:36px;padding-top:20px;border-top:1px solid var(--line2)">This article is general information, not personal medical advice. Please book an examination for advice about your own oral health.</p>
 <div class="panel" style="margin-top:36px"><div class="kicker">Related treatments</div><div style="display:flex;gap:10px;flex-wrap:wrap">${p.rel.map(r=>`<a class="btn btn-line btn-sm" href="#t-${r}">${TB[r].n}</a>`).join("")}</div></div></div></div></div></section>
 <section class="band alt"><div class="wrap"><div class="kicker reveal">Keep reading</div><h2 class="reveal d1" style="margin-bottom:36px">Related Articles.</h2><div class="bgrid">${rel.map(bcard).join("")}</div></div></section>${ctaBand()}`};
pages.contact=()=>`${pageHero([["Contact"]],"Get in touch","We're Here to <em>Help.</em>","Questions, enquiries or a first consultation — reach us however suits you.")}
 <section class="band"><div class="wrap split" style="align-items:start"><form class="formcard reveal" id="enqForm" novalidate><h3 style="margin-bottom:24px">Send an enquiry</h3><div class="fgrid"><div class="field"><label for="e-name">Name</label><input class="inp" id="e-name" name="name" autocomplete="name" required minlength="2"><span class="em"></span></div><div class="field"><label for="e-phone">Phone</label><input class="inp" id="e-phone" name="phone" type="tel" autocomplete="tel" required><span class="em"></span></div><div class="field"><label for="e-email">Email</label><input class="inp" id="e-email" name="email" type="email" autocomplete="email" required><span class="em"></span></div><div class="field"><label for="e-int">Treatment interest</label><select class="inp" id="e-int" name="interest"><option value="">General enquiry</option>${T.map(t=>`<option>${t.n}</option>`).join("")}</select></div><div class="field full"><label for="e-msg">Message</label><textarea class="inp" id="e-msg" name="message" required minlength="10"></textarea><span class="em"></span></div><label class="check full"><input type="checkbox" name="consent" required> I agree to Aurelia Dental Studio contacting me about my enquiry, as described in the <a href="#privacy" style="color:var(--champ)">Privacy Policy</a>.</label><span class="em full" id="e-consent-em" style="font-size:12.5px;color:#e39184"></span></div><button class="btn btn-gold" type="submit" style="margin-top:22px">Send enquiry ${ic("arrow")}</button></form>
 <div style="display:grid;gap:22px"><div class="info reveal d1"><div class="row">${ic("pin")}<div><b>Clinic address</b><span class="mute">${P("address")}</span></div></div><div class="row">${ic("phone")}<div><b>Phone</b><a class="mute" href="${telHref()}">${P("phoneDisplay")}</a></div></div><div class="row">${ic("mail")}<div><b>Email</b><a class="mute" href="mailto:${esc(CFG.email)}">${P("email")}</a></div></div><div class="row">${ic("wa")}<div><b>WhatsApp</b><a class="mute" href="${waHref()}">Message us</a></div></div><div class="row">${ic("clock")}<div style="flex:1"><b>Opening hours</b><div class="hours">${hoursRows().map(([d,h])=>`<span>${esc(d)}</span><span>${esc(h||"")}</span>`).join("")}</div></div></div><a class="btn btn-gold btn-sm" href="${dirHref()}" style="align-self:start">${ic("pin")} Directions</a></div>
 <div class="panel reveal d2" style="border-color:rgba(227,145,132,.35);background:linear-gradient(160deg,rgba(227,145,132,.06),transparent),var(--card)"><div class="kicker" style="color:#e9a397">Dental emergency?</div><p style="margin:0 0 14px">For severe pain, swelling, trauma or a knocked-out tooth, call our emergency line:</p><a class="btn btn-line" href="tel:${esc(CFG.emergency.replace(/[^\d+]/g,""))}">${ic("phone")} ${P("emergency")}</a><p class="small mute" style="margin:14px 0 0">If you have difficulty breathing or swallowing, or swelling spreading to your eye or neck, contact your local emergency services immediately.</p></div></div></div></section>
 <section class="band alt">${locationBlock()}</section><section class="band tight"><div class="wrap"><div class="scene reveal" style="aspect-ratio:21/8">${pic("building","Aurelia Dental Studio building")}</div></div></section>`;
pages.legal=k=>{const LT={privacy:"Privacy Policy",terms:"Terms and Conditions",cookies:"Cookie Policy",accessibility:"Accessibility Statement"}[k];return `${pageHero([[LT]],"Legal",LT,"")}<section class="band"><div class="wrap prose"><div class="disclaim">${ic("info")}<span>This page is a placeholder. Replace it with a policy prepared or reviewed by a qualified professional for your jurisdiction.</span></div>${k==="privacy"?`<h2>What this policy should cover</h2><p>Which personal and health information you collect (enquiry and appointment forms, newsletter), why, the lawful basis, how long you keep it, who you share it with (for example, your booking and email providers), and how patients can access, correct or delete their data.</p>`:k==="terms"?`<h2>What these terms should cover</h2><p>Use of the website, appointment requests and cancellations, fees and payment, the informational nature of website content, and limitation of liability.</p>`:""}${k==="cookies"?`<h2>What this policy should cover</h2><p>Which cookies and similar technologies the site uses (essential, analytics, marketing), why, how long they last, and how visitors can manage consent.</p>`:""}${k==="accessibility"?`<h2>Our commitment</h2><p>We aim for this website to meet WCAG 2.2 AA: keyboard navigation, visible focus, sufficient contrast, descriptive alternative text and reduced motion when your device requests it. If anything is hard to use, please contact us at ${P("email")} and we'll help.</p>`:""}</div></section>`};

/* ============ BOOKING ============ */
const bk={step:1,t:"",d:"",date:"",time:"",name:"",phone:"",email:"",msg:"",consent:false,m:null,done:null};
const STEPS=["Treatment","Dentist","Date","Time","Details","Review"];
const TIMES=["09:30","10:30","11:30","12:30","14:30","15:30","16:30","17:30"];
const fmtDate=s=>{if(!s)return"";const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
pages.book=pre=>{if(pre&&TB[pre]){bk.t=pre;if(bk.step===1)bk.step=2}if(!bk.m){const n=new Date();bk.m=new Date(n.getFullYear(),n.getMonth(),1)}
 return `${pageHero([["Book Appointment"]],"Appointment request","Reserve Your <em>Visit.</em>","Six short steps. Our team will confirm your appointment by phone or email.")}<section class="band"><div class="wrap" style="max-width:980px"><div class="formcard" id="bkCard"></div><p class="note" style="margin-top:18px">${ic("info")} This is an appointment request, not a confirmed booking. Live availability will appear once a scheduling system is connected.</p></div></section>`};
function renderBk(){
  const el=$("#bkCard");if(!el)return;
  if(bk.done){const r=bk.done;el.innerHTML=`<div class="ok-box"><div class="seal">${ic("check")}</div><div class="kicker" style="justify-content:center">Request received</div><h2>Thank you, ${esc(r.name.split(" ")[0])}.</h2><p class="lead" style="margin:16px auto 26px">Your appointment request is <b style="color:var(--champ)">pending confirmation</b>. Our team will contact you to confirm a time.</p><div class="summary" style="margin:0 auto;text-align:left"><div><span>Reference</span><b>${esc(r.id)}</b></div><div><span>Treatment</span><b>${esc(r.tn)}</b></div><div><span>Preferred</span><b>${esc(fmtDate(r.date))} · ${esc(r.time)}</b></div></div><p class="small mute" style="margin-top:20px">Prototype: saved in this browser only. In production this is stored in Supabase, the clinic is notified and a confirmation email is sent.</p><div class="hero-cta" style="justify-content:center;margin-top:24px"><a class="btn btn-line" href="#home">Back to home</a><button class="btn btn-gold" data-bk="new">Make another request</button></div></div>`;return}
  const s=bk.step;let body="",can=false;
  if(s===1){body=`<h3>Which treatment are you interested in?</h3><button class="opt${bk.t==="consultation"?" on":""}" data-pick-t="consultation" style="margin-top:22px;width:100%">${ic("plan")}<span><b>General consultation</b><small>Not sure yet — let's talk it through</small></span></button>${CATS.map(c=>`<div class="opt-cat">${c.n}</div><div class="opt-grid">${T.filter(t=>t.c===c.k).map(t=>`<button class="opt${bk.t===t.s?" on":""}" data-pick-t="${t.s}">${ic(t.ic)}<span>${t.n}</span></button>`).join("")}</div>`).join("")}`;can=!!bk.t}
  if(s===2){body=`<h3>Preferred dentist</h3><div class="opt-grid" style="margin-top:22px">${[{s:"any",role:"No preference",spec:"First available clinician"},...TEAM].map(m=>`<button class="opt${bk.d===m.s?" on":""}" data-pick-d="${m.s}">${ic(m.s==="any"?"spark":"user")}<span><b>${m.role}</b><small>${m.spec}</small></span></button>`).join("")}</div>`;can=!!bk.d}
  if(s===3){const m=bk.m,first=(m.getDay()+6)%7,days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),today=new Date();today.setHours(0,0,0,0);const max=new Date(today);max.setDate(max.getDate()+90);const cl=closed();
    let cells=["Mo","Tu","We","Th","Fr","Sa","Su"].map(d=>`<span class="dw">${d}</span>`).join("")+"<span></span>".repeat(first);
    for(let d=1;d<=days;d++){const dt=new Date(m.getFullYear(),m.getMonth(),d);const k=ymd(dt);const dis=dt<=today||dt>max||cl.includes(dt.getDay());cells+=`<button ${dis?"disabled":""} class="${k===bk.date?"on":""}${+dt===+today?" today":""}" data-pick-date="${k}" aria-label="${fmtDate(k)}">${d}</button>`}
    const prevOk=m>new Date(today.getFullYear(),today.getMonth(),1);
    body=`<h3>Choose a preferred date</h3><div class="cal" style="margin-top:22px"><div class="cal-h"><button class="ico-btn" data-mon="-1" ${prevOk?"":"disabled"} aria-label="Previous month">${ic("left")}</button><b>${m.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</b><button class="ico-btn" data-mon="1" aria-label="Next month">${ic("right")}</button></div><div class="cal-g">${cells}</div></div><p class="small mute" style="margin-top:16px">Closed days are unavailable. Requests can be made up to 90 days ahead.</p>`;can=!!bk.date}
  if(s===4){const sat=bk.date&&new Date(bk.date+"T12:00").getDay()===6;const list=sat?TIMES.filter(t=>t<"15:00"):TIMES;body=`<h3>Preferred time</h3><p class="mute" style="margin:6px 0 22px">${esc(fmtDate(bk.date))}. These are preferences — the clinic will confirm the exact time.</p><div class="times">${list.map(t=>`<button class="${bk.time===t?"on":""}" data-pick-time="${t}">${t}</button>`).join("")}</div>`;can=!!bk.time}
  if(s===5){body=`<h3>Your details</h3><div class="fgrid" style="margin-top:22px" id="bkForm"><div class="field"><label for="b-name">Full name</label><input class="inp" id="b-name" data-bkf="name" value="${esc(bk.name)}" autocomplete="name"><span class="em"></span></div><div class="field"><label for="b-phone">Phone number</label><input class="inp" id="b-phone" data-bkf="phone" type="tel" value="${esc(bk.phone)}" autocomplete="tel"><span class="em"></span></div><div class="field full"><label for="b-email">Email</label><input class="inp" id="b-email" data-bkf="email" type="email" value="${esc(bk.email)}" autocomplete="email"><span class="em"></span></div><div class="field full"><label for="b-msg">Additional message (optional)</label><textarea class="inp" id="b-msg" data-bkf="msg">${esc(bk.msg)}</textarea></div><label class="check full"><input type="checkbox" data-bkf="consent" ${bk.consent?"checked":""}> I agree to be contacted about this request, as described in the Privacy Policy.</label><span class="em full" id="b-consent-em" style="font-size:12.5px;color:#e39184"></span></div>`;can=true}
  if(s===6){const tn=bk.t==="consultation"?"General consultation":TB[bk.t].n;const dn=bk.d==="any"?"No preference":TEAM.find(m=>m.s===bk.d).role;
    body=`<h3>Review your request</h3><div class="summary" style="margin-top:22px">${[["Treatment",tn,1],["Dentist",dn,2],["Preferred date",fmtDate(bk.date),3],["Preferred time",bk.time,4],["Name",bk.name,5],["Phone",bk.phone,5],["Email",bk.email,5]].map(([a,b,g])=>`<div><span>${a}</span><b>${esc(b)}<button data-goto="${g}">Edit</button></b></div>`).join("")}${bk.msg?`<div><span>Message</span><b style="max-width:60%;font-weight:400">${esc(bk.msg)}</b></div>`:""}</div><p class="em" id="bkErr" style="color:#e39184;margin-top:16px"></p>`;can=true}
  el.innerHTML=`<div class="steps" aria-label="Progress">${STEPS.map((n,i)=>`<div class="${i+1<s?"done":i+1===s?"cur":""}">${i+1}. ${n}</div>`).join("")}</div>${body}<div class="bk-nav"><button class="btn btn-line" data-bk="back" ${s===1?"disabled":""}>${ic("back")} Back</button><button class="btn btn-gold" data-bk="next" ${can?"":"disabled"}>${s===6?"Submit request":"Continue"} ${ic("arrow")}</button></div>`;
}
const vEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), vPhone=v=>{const d=v.replace(/\D/g,"");return d.length>=7&&d.length<=15};
function bkValidate(){
  let ok=true;const set=(id,msg)=>{const f=$("#"+id).closest(".field");f.classList.toggle("err",!!msg);f.querySelector(".em").textContent=msg||"";if(msg)ok=false};
  set("b-name",bk.name.trim().length<2?"Please enter your full name.":"");
  set("b-phone",!vPhone(bk.phone)?"Please enter a valid phone number.":"");
  set("b-email",!vEmail(bk.email.trim())?"Please enter a valid email address.":"");
  $("#b-consent-em").textContent=bk.consent?"":"Please confirm we may contact you.";if(!bk.consent)ok=false;
  if(!ok){const f=$("#bkForm .err .inp");f&&f.focus()}return ok;
}
function bkSubmit(){
  const list=store.get("aur_appts",[]);const ph=bk.phone.replace(/\D/g,"");
  if(list.some(a=>a.phone.replace(/\D/g,"")===ph&&a.date===bk.date&&a.time===bk.time&&a.status!=="cancelled")){$("#bkErr").textContent="You already have a pending request for this date and time. Choose another time or contact us.";return}
  const rec={id:"AUR-"+Date.now().toString(36).toUpperCase().slice(-6),created:new Date().toISOString(),status:"pending",t:bk.t,tn:bk.t==="consultation"?"General consultation":TB[bk.t].n,d:bk.d,dn:bk.d==="any"?"No preference":TEAM.find(m=>m.s===bk.d).role,date:bk.date,time:bk.time,name:bk.name.trim(),phone:bk.phone.trim(),email:bk.email.trim(),msg:bk.msg.trim()};
  list.push(rec);if(!store.set("aur_appts",list)){$("#bkErr").textContent="Couldn't save in this browser. Please call or WhatsApp us instead.";return}
  bk.done=rec;renderBk();window.scrollTo({top:$("#bkCard").offsetTop-120,behavior:"smooth"});
}

/* ============ ADMIN ============ */
let admTab="overview";
pages.admin=()=>`<section class="phero" style="padding-bottom:30px"><div class="wrap">${breadcrumbs([["Admin"]])}<div class="kicker">Clinic dashboard</div><h1 style="font-size:clamp(40px,5vw,64px)">Admin <em>Preview.</em></h1><p class="lead">Manage appointment requests, enquiries and site settings. In this prototype, data lives in this browser only; the production build uses Supabase with authentication and role-based access.</p></div></section><div id="admRoot"></div>`;
function renderAdmin(){
  const root=$("#admRoot");if(!root)return;
  let entered=false;try{entered=sessionStorage.getItem("aur_adm")==="1"}catch(e){}
  if(!entered){root.innerHTML=`<section class="band"><div class="wrap" style="max-width:560px"><div class="formcard" style="text-align:center"><div class="ok-box" style="padding:10px"><div class="seal">${ic("shield")}</div><h3>Secure sign-in goes here</h3><p class="mute" style="margin:12px 0 24px">Production uses Supabase Auth (email + password or magic link) with staff roles. This prototype has no real authentication, so it shows only what was submitted from this browser.</p><button class="btn btn-gold" data-adm-enter>Enter admin preview ${ic("arrow")}</button></div></div></div></section>`;return}
  const appts=store.get("aur_appts",[]),enq=store.get("aur_enq",[]),fb=store.get("aur_fb",[]),nl=store.get("aur_nl",[]);
  const tabs=[["overview","grid","Overview"],["appts","cal","Appointments"],["calendar","clock","Booking calendar"],["enq","inbox","Enquiries"],["content","pen","Content"],["settings","cog","Website settings"]];
  let main="";
  if(admTab==="overview"){const up=appts.filter(a=>a.status==="pending").sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5);
    main=`<h2 style="font-size:36px">Overview</h2><div class="kpis">${[[appts.filter(a=>a.status==="pending").length,"Pending requests"],[appts.filter(a=>a.status==="confirmed").length,"Confirmed"],[enq.length,"Enquiries"],[fb.length+nl.length,"Feedback & subscribers"]].map(([n,l])=>`<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join("")}</div><p class="note">${ic("info")} Counts come only from real submissions in this browser — nothing is simulated.</p><h3 style="margin:30px 0 14px">Next pending requests</h3>${up.length?apptTable(up,false):`<div class="empty">No pending requests yet. Try the <a href="#book" style="color:var(--champ)">booking flow</a>.</div>`}`}
  if(admTab==="appts"){main=`<h2 style="font-size:36px">Appointments</h2><div class="tools"><input class="inp" id="admQ" type="search" placeholder="Search name, phone, reference" value="${esc(admQ)}"><select class="inp" id="admS" style="max-width:200px"><option value="">All statuses</option>${["pending","confirmed","cancelled"].map(s=>`<option ${admS===s?"selected":""}>${s}</option>`).join("")}</select></div><div id="admList">${apptList(appts)}</div>`}
  if(admTab==="calendar"){const by={};appts.filter(a=>a.status!=="cancelled").forEach(a=>{(by[a.date]=by[a.date]||[]).push(a)});const ds=Object.keys(by).sort();
    main=`<h2 style="font-size:36px">Booking calendar</h2><p class="mute">Requests grouped by preferred date.</p>${ds.length?ds.map(d=>`<div class="panel" style="margin-top:16px"><div class="kicker" style="margin-bottom:8px">${esc(fmtDate(d))}</div>${by[d].sort((a,b)=>a.time.localeCompare(b.time)).map(a=>`<div style="display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid var(--line2);flex-wrap:wrap"><span><b>${esc(a.time)}</b> · ${esc(a.name)} — ${esc(a.tn)}</span><span class="badge ${esc(a.status)}">${esc(a.status)}</span></div>`).join("")}</div>`).join(""):`<div class="empty" style="margin-top:20px">No requests to show.</div>`}`}
  if(admTab==="enq"){main=`<h2 style="font-size:36px">Enquiries &amp; messages</h2>${enq.length?`<table class="tbl stack" style="margin-top:20px"><thead><tr><th>Received</th><th>Name</th><th>Contact</th><th>Interest</th><th>Message</th><th></th></tr></thead><tbody>${enq.slice().reverse().map(e=>`<tr><td data-l="Received">${esc(new Date(e.created).toLocaleString("en-GB"))}</td><td data-l="Name">${esc(e.name)}</td><td data-l="Contact">${esc(e.phone)}<br><span class="mute">${esc(e.email)}</span></td><td data-l="Interest">${esc(e.interest||"General")}</td><td data-l="Message">${esc(e.message)}</td><td data-l=""><button class="link" data-del-enq="${esc(e.id)}">Delete</button></td></tr>`).join("")}</tbody></table>`:`<div class="empty" style="margin-top:20px">No enquiries yet.</div>`}<h3 style="margin:36px 0 12px">Patient feedback</h3>${fb.length?fb.slice().reverse().map(f=>`<div class="panel" style="margin-top:10px"><b>${esc(f.rating)}</b> · <span class="mute">${esc(f.name||"Anonymous")}</span><p style="margin:8px 0 0">${esc(f.message)}</p></div>`).join(""):`<div class="empty">No feedback yet.</div>`}<h3 style="margin:36px 0 12px">Newsletter subscribers</h3>${nl.length?`<p>${nl.map(esc).join(", ")}</p>`:`<div class="empty">No subscribers yet.</div>`}`}
  if(admTab==="content"){main=`<h2 style="font-size:36px">Content</h2><p class="mute">Treatments, dentist profiles, gallery cases, reviews and blog posts. In production each is a Supabase table with create, edit, publish and image upload.</p>${[["Treatments",T.map(t=>[t.n,"#t-"+t.s])],["Dentist profiles",TEAM.map(m=>[m.role,"#team-"+m.s])],["Smile gallery",CASES.map(c=>[c.t,"#"+c.id])],["Blog CMS",POSTS.map(p=>[p.t,"#post-"+p.s])]].map(([h,items])=>`<div class="panel" style="margin-top:16px"><div class="kicker" style="margin-bottom:6px">${h} · ${items.length}</div>${items.map(([n,l])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--line2)"><span>${n}</span><a class="link" href="${l}">View ${ic("arrow")}</a></div>`).join("")}</div>`).join("")}<div class="panel" style="margin-top:16px"><div class="kicker">Reviews</div><p class="mute" style="margin:0">Connect the Google Business Profile in Settings to display your verified rating. Individual reviews are pulled from Google, never typed in.</p></div>`}
  if(admTab==="settings"){const f=[["phoneDisplay","Phone (display)"],["tel","Phone (dial format, e.g. +441234567890)"],["whatsapp","WhatsApp number (digits, country code)"],["waMessage","WhatsApp prefilled message"],["email","Email"],["address","Clinic address"],["mapsQuery","Google Maps search / place name"],["emergency","Emergency number"],["closedDays","Closed weekdays (0=Sun … 6=Sat, comma-separated)"],["googleRating","Verified Google rating (e.g. 4.9) — leave blank until verified"],["googleCount","Verified Google review count"],["googleUrl","Google Business Profile link"],["instagram","Instagram URL"],["facebook","Facebook URL"],["youtube","YouTube URL"],["linkedin","LinkedIn URL"]];
    main=`<h2 style="font-size:36px">Website settings</h2><form id="setForm" class="formcard" style="margin-top:20px" novalidate><div class="fgrid">${f.map(([k,l])=>`<div class="field"><label for="cfg-${k}">${l}</label><input class="inp" id="cfg-${k}" name="${k}" value="${esc(CFG[k])}"></div>`).join("")}<div class="field full"><label for="cfg-hours">Opening hours (one per line: Day|Hours)</label><textarea class="inp" id="cfg-hours" name="hours">${esc(CFG.hours)}</textarea></div></div><div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap"><button class="btn btn-gold" type="submit">Save settings</button><button class="btn btn-line" type="button" data-cfg-reset>Reset to placeholders</button></div></form>`}
  root.innerHTML=`<div class="adm"><aside class="adm-side">${tabs.map(([k,i,n])=>`<button class="${admTab===k?"on":""}" data-adm-tab="${k}">${ic(i)} ${n}</button>`).join("")}<button data-adm-exit style="margin-top:auto">${ic("logout")} Exit preview</button></aside><div class="adm-main">${main}</div></div>`;
}
let admQ="",admS="";
const apptTable=(rows,edit=true)=>`<table class="tbl stack"><thead><tr><th>Ref</th><th>Patient</th><th>Treatment</th><th>Preferred</th><th>Status</th>${edit?"<th></th>":""}</tr></thead><tbody>${rows.map(a=>`<tr><td data-l="Ref">${esc(a.id)}</td><td data-l="Patient"><b>${esc(a.name)}</b><br><span class="mute small">${esc(a.phone)} · ${esc(a.email)}</span>${a.msg?`<br><span class="small mute">“${esc(a.msg)}”</span>`:""}</td><td data-l="Treatment">${esc(a.tn)}<br><span class="mute small">${esc(a.dn)}</span></td><td data-l="Preferred" style="white-space:nowrap">${esc(a.date)}<br><span class="mute">${esc(a.time)}</span></td><td data-l="Status">${edit?`<select data-status="${esc(a.id)}" aria-label="Status">${["pending","confirmed","cancelled"].map(s=>`<option ${a.status===s?"selected":""}>${s}</option>`).join("")}</select>`:`<span class="badge ${esc(a.status)}">${esc(a.status)}</span>`}</td>${edit?`<td data-l=""><button class="link" data-del-appt="${esc(a.id)}">Delete</button></td>`:""}</tr>`).join("")}</tbody></table>`;
const apptList=appts=>{const q=admQ.toLowerCase();const r=appts.filter(a=>(!admS||a.status===admS)&&(!q||[a.name,a.phone,a.email,a.id].join(" ").toLowerCase().includes(q))).sort((a,b)=>b.created.localeCompare(a.created));return r.length?apptTable(r):`<div class="empty">${appts.length?"No requests match.":"No appointment requests yet."}</div>`};

/* ============ HERO (video tooth with pointer + scroll depth) ============ */
const Hero=(()=>{
  let host=null,tilt=null,vid=null,raf=0,io=null;const tgt={x:0,y:0},cur={x:0,y:0};let sp=0;
  const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function loop(){raf=requestAnimationFrame(loop);cur.x+=(tgt.x-cur.x)*.06;cur.y+=(tgt.y-cur.y)*.06;
    if(tilt)tilt.style.transform=`perspective(1400px) translate3d(${cur.x*-14}px,${sp*70+cur.y*-8}px,0) rotateY(${cur.x*7}deg) rotateX(${cur.y*-5}deg) scale(${1-sp*.08})`}
  function onMove(e){if(!host||e.pointerType==="touch")return;const r=host.getBoundingClientRect();tgt.x=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));tgt.y=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2))}
  addEventListener("pointermove",onMove,{passive:true});
  return{mount(el){host=el;tilt=$(".tilt",el);vid=$("video",el);if(!vid)return;
      const ready=()=>el.classList.add("gl");vid.addEventListener("playing",ready,{once:true});
      if(!RM){const p=vid.play();p&&p.catch(()=>{})}
      io=new IntersectionObserver(es=>{if(RM)return;es[0].isIntersecting?vid.play().catch(()=>{}):vid.pause()});io.observe(el);
      if(!RM&&!raf)loop()},
    unmount(){cancelAnimationFrame(raf);raf=0;io&&io.disconnect();host=tilt=vid=null},
    setScroll(p){sp=p}};
})();

/* ============ ROUTER ============ */
const META={home:["Aurelia Dental Studio — Healthy Smiles. Happier Lives.","Premium cosmetic, restorative and general dentistry with personalised care."],about:["About Us | Aurelia Dental Studio","Our story, philosophy, technology and team."],treatments:["Treatments | Aurelia Dental Studio","Cosmetic, restorative, orthodontic, general and specialized dentistry."],gallery:["Smile Gallery | Aurelia Dental Studio","Before-and-after smile transformations by treatment."],reviews:["Reviews | Aurelia Dental Studio","Verified Google reviews from our patients."],book:["Book an Appointment | Aurelia Dental Studio","Request an appointment online in six simple steps."],blog:["Blog | Aurelia Dental Studio","Practical oral health guidance from our clinical team."],contact:["Contact | Aurelia Dental Studio","Address, opening hours, phone, WhatsApp and enquiry form."],admin:["Admin | Aurelia Dental Studio","Clinic dashboard."]};
const main=$("#main");
function resolveRoute(h){let html=null,key=h,title,desc;
  if(h==="home")html=pages.home();
  else if(h==="about")html=pages.about();
  else if(h==="treatments")html=pages.treatments();
  else if(h.startsWith("treatments-")){key="treatments";html=pages.treatments(h.slice(11))}
  else if(h.startsWith("t-")){key="treatments";html=pages.treatment(h.slice(2));const t=TB[h.slice(2)];if(t){title=`${t.n} | Aurelia Dental Studio`;desc=t.d}}
  else if(h==="team"){key="about";html=pages.teamList();title="Our Dentists | Aurelia Dental Studio";desc="Meet Aurelia's dentists: prosthodontics, orthodontics and cosmetic dentistry."}
  else if(h.startsWith("team-")){key="about";html=pages.team(h.slice(5));const m=TEAM.find(x=>x.s===h.slice(5));if(m){title=`${m.name}, ${m.spec} | Aurelia Dental Studio`;desc=m.short}}
  else if(h.startsWith("category-")){key="treatments";html=pages.category(h.slice(9));const c=CATS.find(x=>x.k===h.slice(9));if(c){title=`${c.n} | Aurelia Dental Studio`;desc=c.d}}
  else if(h==="technology"){key="about";html=pages.technology();title="Technology | Aurelia Dental Studio"}
  else if(h==="tour"){key="about";html=pages.tour();title="Clinic Tour | Aurelia Dental Studio"}
  else if(h==="careers"){key="about";html=pages.careers();title="Careers | Aurelia Dental Studio"}
  else if(h==="new-patients"){key="about";html=pages.newPatients();title="New Patients | Aurelia Dental Studio"}
  else if(h==="fees"){key="about";html=pages.fees();title="Fees & Payment | Aurelia Dental Studio"}
  else if(h==="emergency"){key="about";html=pages.emergency();title="Emergency Dental Care | Aurelia Dental Studio"}
  else if(h==="aftercare"){key="about";html=pages.aftercare();title="Aftercare | Aurelia Dental Studio"}
  else if(h==="faq"){key="about";html=pages.faqPage();title="FAQs | Aurelia Dental Studio"}
  else if(h==="smile-assessment"){key="about";html=pages.assessment();title="Smile Assessment | Aurelia Dental Studio"}
  else if(h==="sitemap"){key="";html=pages.sitemap();title="Sitemap | Aurelia Dental Studio"}
  else if(h==="gallery")html=pages.gallery();
  else if(h.startsWith("case-")){key="gallery";html=pages.case(h)}
  else if(h==="reviews")html=pages.reviews();
  else if(h==="book"||h.startsWith("book-")){key="book";if(bk.done){Object.assign(bk,{step:1,t:"",d:"",date:"",time:"",done:null})}if(h.startsWith("book-with-")){bk.d=h.slice(10);html=pages.book("")}else html=pages.book(h.slice(5))}
  else if(h==="blog")html=pages.blog();
  else if(h.startsWith("post-")){key="blog";html=pages.post(h.slice(5));const p=PB[h.slice(5)];if(p){title=`${p.t} | Aurelia Journal`;desc=p.ex}}
  else if(h==="contact")html=pages.contact();
  else if(h==="admin")html=pages.admin();
  else if(["privacy","terms","cookies","accessibility"].includes(h)){key="";html=pages.legal(h);title={privacy:"Privacy Policy",terms:"Terms and Conditions",cookies:"Cookie Policy",accessibility:"Accessibility"}[h]+" | Aurelia Dental Studio"}
  if(html==null){key="";html=`${pageHero([["Not found"]],"404","Page Not <em>Found.</em>","The page you're looking for doesn't exist.")}<section class="band"><div class="wrap"><a class="btn btn-gold" href="#home">Return home</a></div></section>`}
  const m=META[key]||[];return {html,key,title:title||m[0]||"Aurelia Dental Studio",desc:desc||m[1]||""}}
function route(){
  const h=currentRoute();const RR=resolveRoute(h);const html=RR.html,key=RR.key;
  document.title=RR.title;const md=$('meta[name="description"]');if(md&&RR.desc)md.content=RR.desc;
  document.body.classList.remove("nav-open");if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  if(h!=="home")Hero.unmount();
  const keep=MPA&&main.dataset.pre==="1"&&!["book","admin"].includes(key)&&!Object.keys(store.get("aur_cfg",{})).length;
  if(!keep){main.classList.remove("show");main.innerHTML=html;if(!MPA)window.scrollTo(0,0)}main.dataset.pre="0";fixLinks(main);
  $$(".nav a[data-nav]").forEach(a=>a.classList.toggle("on",a.dataset.nav===key));$$(".has-dd .dd a,.mega a").forEach(a=>a.blur());
  requestAnimationFrame(()=>requestAnimationFrame(()=>main.classList.add("show")));
  enhance(main);collectPar();
  const first=!route._ran;route._ran=true;
  if(first&&!RMQ)setTimeout(observeReveal,950);else observeReveal();
  const st=$("#stage");if(st)setTimeout(()=>st.classList.remove("pre"),first?1000:150);
  requestAnimationFrame(scrollFx);
  if(h==="home")Hero.mount($("#stage"));
  if(key==="book")renderBk();
  if(h==="admin")renderAdmin();
  if(h==="blog")renderBlogList();
  onScroll();
}
let rio=null;
function observeReveal(){rio&&rio.disconnect();const els=$$(".reveal:not(.in)");if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
  const proxy=new Map();
  rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=proxy.get(e.target);(t||[e.target]).forEach(x=>x.classList.add("in"));if(!t||!e.target.classList.contains("reveal"))rio.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px",threshold:.08});
  els.forEach(e=>{if(e.classList.contains("rv-img")){const p=e.parentElement;if(!proxy.has(p))proxy.set(p,[]);proxy.get(p).push(e);rio.observe(p)}else rio.observe(e)});
  // parents that are themselves .reveal: reveal both on their own intersection
  proxy.forEach((list,p)=>{if(p.classList.contains("reveal")&&!p.classList.contains("in"))list.push(p)})}


/* ============ SCROLL CHOREOGRAPHY ============ */
const RMQ=matchMedia("(prefers-reduced-motion: reduce)").matches;
function splitWords(el){
  let i=0;const walk=node=>{[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){const parts=n.textContent.split(/(\s+)/);const f=document.createDocumentFragment();
      parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(" "));return}const w=document.createElement("span");w.className="w";const inner=document.createElement("span");inner.textContent=p;inner.style.setProperty("--i",i++);w.appendChild(inner);f.appendChild(w)});
      n.replaceWith(f)}
    else if(n.nodeType===1&&n.tagName!=="BR"&&!n.classList.contains("pm")&&!n.matches("svg"))walk(n)})};
  walk(el);el.classList.add("sw");if(getComputedStyle(el).display.includes("flex")){const w=document.createElement("span");while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w)}
}
const STAGGER=".sig,.pgrid,.tgrid,.cgrid,.bgrid,.ins,.tst,.icons4,.trust-row,.why,.timeline,.blist,.feat-list,.exp-strip,.cols2,.kpis,.opt-grid,.hero-meta,.faq,.socials,.ft-grid";
function enhance(root){
  if(RMQ)return;
  $$("main h1, main h2, main .th",root).forEach(h=>{if(h.dataset.enh||h.closest(".formcard,.modal,.adm,#bkCard"))return;h.dataset.enh=1;splitWords(h);h.classList.add("reveal")});
  $$(".timg.photo,.portrait",root).forEach(t=>{if(t.dataset.enh||t.closest(".modal,.diff-img"))return;t.dataset.enh=1;t.classList.add("reveal","rv-img")});
  $$(STAGGER,root).forEach(g=>{[...g.children].forEach((c,k)=>{const d=Math.min(k,8)*110;if(!c.classList.contains("reveal"))c.classList.add("reveal");c.style.transitionDelay=d+"ms";$$(".rv-img",c).forEach(x=>{x.style.transitionDelay=(d+120)+"ms"});$$(".sw",c).forEach(x=>x.style.setProperty("--d0",(d+200)+"ms"))})});
  $$(".diff-txt>*,.exp-txt>*,.duo-r>*,.sec-head>div>*",root).forEach((c,k,arr)=>{if(!c.classList.contains("reveal"))c.classList.add("reveal")});
  $$(".diff-img img,.exp-strip img,.split .scene img,.thero .timg img,.bfeat .bimg img,.art ~ * img,.post-hero img,.scene img",root).forEach(im=>{if(!im.closest(".scroller,.modal"))im.classList.add("par")});
  $$("main .bimg.reveal img",root).forEach(im=>im.classList.add("par"));
}
let parEls=[],ticking=false;
function collectPar(){parEls=$$("img.par")}
function scrollFx(){
  ticking=false;const vh=innerHeight,y=scrollY;
  const prog=$("#prog");if(prog){const max=document.documentElement.scrollHeight-vh;prog.style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`}
  if(RMQ)return;
  for(const im of parEls){const r=im.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)continue;const p=(r.top+r.height/2-vh/2)/vh;im.style.setProperty("--py",(p*-9).toFixed(2)+"%")}
  const hc=$(".hero-copy");if(hc){const k=Math.min(1,y/(vh*.8));hc.style.transform=`translate3d(0,${y*.28}px,0)`;hc.style.opacity=(1-k*1.1).toFixed(3)}
  const ex=$(".exp");if(ex){const r=ex.getBoundingClientRect();const p=Math.max(0,Math.min(1,(vh-r.top)/(vh*.75)));ex.querySelector(".exp-strip").style.setProperty("--ex",((1-p)*14).toFixed(2)+"%")}
}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollFx)}},{passive:true});
addEventListener("resize",()=>requestAnimationFrame(scrollFx));

/* ============ BLOG LIST ============ */
let bf="all",bq="",bp=1;const PER=3;
function renderBlogList(){const el=$("#blist");if(!el)return;const rest=POSTS.slice(1);const q=bq.toLowerCase();
  const r=(bf==="all"&&!q?rest:POSTS).filter(p=>(bf==="all"||p.c===bf)&&(!q||(p.t+" "+p.ex+" "+p.c).toLowerCase().includes(q)));
  const pages=Math.max(1,Math.ceil(r.length/PER));bp=Math.min(bp,pages);
  el.innerHTML=r.length?r.slice((bp-1)*PER,bp*PER).map(bcard).join(""):`<div class="empty" style="grid-column:1/-1">No articles match. Try another category or search.</div>`;
  enhance(el);requestAnimationFrame(()=>$$(".reveal",el).forEach(x=>x.classList.add("in")));
  $("#bpage").innerHTML=pages>1?Array.from({length:pages},(_,i)=>`<button class="chip${i+1===bp?" on":""}" data-bp="${i+1}" aria-label="Page ${i+1}">${i+1}</button>`).join(""):"";
}

/* ============ GLOBAL EVENTS ============ */
const toast=msg=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),2600)};
function openModal(html){$("#modal-body").innerHTML=html;$("#modal").classList.add("open");document.body.style.overflow="hidden";setTimeout(()=>$(".modal-x").focus(),50)}
function closeModal(){$("#modal").classList.remove("open");document.body.style.overflow="";setTimeout(()=>{$("#modal-body").innerHTML=""},350)}
function onScroll(){const y=scrollY;const hd=$("#hd");if(hd)hd.classList.toggle("solid",y>30);const hero=$("#hero");if(hero){Hero.setScroll(Math.min(1,y/Math.max(1,hero.offsetHeight)))}
  const sc=$("#clinicScroll");if(sc){const r=sc.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;sc.style.setProperty("--px",(p*-18).toFixed(1)+"px")}}
addEventListener("scroll",onScroll,{passive:true});
function setBA(ba,pct){pct=Math.max(0,Math.min(100,pct));ba.style.setProperty("--p",pct+"%");const i=$("input",ba);if(i)i.value=pct}
function validateForm(form){let ok=true;$$("[required]",form).forEach(inp=>{const f=inp.closest(".field");let msg="";const v=(inp.value||"").trim();
  if(inp.type==="checkbox"){if(!inp.checked){ok=false;const em=form.querySelector("#e-consent-em");if(em)em.textContent="Please confirm we may contact you."}else{const em=form.querySelector("#e-consent-em");if(em)em.textContent=""}return}
  if(!v)msg="This field is required.";else if(inp.type==="email"&&!vEmail(v))msg="Please enter a valid email address.";else if(inp.type==="tel"&&!vPhone(v))msg="Please enter a valid phone number.";else if(inp.minLength>0&&v.length<inp.minLength)msg=`Please enter at least ${inp.minLength} characters.`;
  if(f){f.classList.toggle("err",!!msg);const em=f.querySelector(".em");if(em)em.textContent=msg}if(msg)ok=false});
  if(!ok){const f=form.querySelector(".err .inp");f&&f.focus()}return ok}

document.addEventListener("click",e=>{
  const a=e.target.closest("a[href^='#']");if(a&&a.getAttribute("href")===location.hash&&!a.closest(".modal")){e.preventDefault();route();return}
  if(e.target.closest("[data-closenav]")){document.body.classList.remove("nav-open");return}
  if(e.target.closest("[data-close]")||e.target.id==="modal"){closeModal();return}
  if(a&&a.closest(".modal"))closeModal();
  if(e.target.closest("[data-story]")){openModal(`<div class="scene" style="aspect-ratio:16/9;background:#000"><video src="${BASE}assets/img/tooth.mp4" controls autoplay muted playsinline style="width:100%;height:100%;object-fit:cover"></video></div><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:14px"><h3>Our story</h3><span class="note">${ic("info")} Replace with your full clinic film before launch.</span></div>`);return}
  const tr=e.target.closest("[data-tour]");if(tr){const i=+tr.dataset.tour;const [k,n]=TOUR[i];openModal(`<img src="${BASE}assets/img/${k}.jpg" alt="${n}" style="width:100%;border-radius:14px"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px"><h3>${n}</h3><div style="display:flex;gap:8px"><button class="ico-btn" data-tour="${(i+TOUR.length-1)%TOUR.length}" aria-label="Previous">${ic("left")}</button><button class="ico-btn" data-tour="${(i+1)%TOUR.length}" aria-label="Next">${ic("right")}</button></div></div>`);return}
  const v=e.target.closest("[data-view]");if(v){const c=CASES.find(x=>x.id===v.dataset.view);openModal(`<div class="kicker">${GCATS.find(g=>g[0]===c.g)[1]}</div><h3 style="margin-bottom:18px">${c.t}</h3>${baSlider(c)}<div style="display:flex;justify-content:space-between;gap:14px;align-items:center;margin-top:16px;flex-wrap:wrap"><span class="note">${ic("info")} Illustration — results vary.</span><a class="btn btn-gold btn-sm" href="#${c.id}">Case details ${ic("arrow")}</a></div>`);return}
  const fc=e.target.closest("[data-filter] .chip");if(fc){const wrap=fc.parentElement;$$(".chip",wrap).forEach(c=>c.classList.toggle("on",c===fc));const grid=$(`[data-cases="${wrap.dataset.filter}"]`);const f=fc.dataset.f;
    if(wrap.dataset.filter==="home"){grid.innerHTML=baSlider(CASES.find(c=>c.g===f)||CASES[0])}
    else $$(".case",grid).forEach(c=>{c.style.display=(f==="all"||c.dataset.g===f)?"":"none"});return}
  const tf=e.target.closest("[data-tfilter] .chip");if(tf){$$("[data-tfilter] .chip").forEach(c=>c.classList.toggle("on",c===tf));$("#tlist").innerHTML=tlist(tf.dataset.f);enhance($("#tlist"));requestAnimationFrame(()=>$$("#tlist .reveal").forEach(x=>x.classList.add("in")));return}
  const bfc=e.target.closest("[data-bfilter] .chip");if(bfc){$$("[data-bfilter] .chip").forEach(c=>c.classList.toggle("on",c===bfc));bf=bfc.dataset.f;bp=1;renderBlogList();return}
  const bpb=e.target.closest("[data-bp]");if(bpb){bp=+bpb.dataset.bp;renderBlogList();$("#blist").scrollIntoView({behavior:"smooth",block:"start"});return}
  const toc=e.target.closest("[data-toc]");if(toc){const t=document.getElementById(toc.dataset.toc);t&&t.scrollIntoView({behavior:"smooth"});return}
  if(e.target.closest("[data-copy]")){const u=location.href;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(()=>toast("Link copied"),()=>toast(u))}else toast(u);return}
  const scb=e.target.closest("[data-sc]");if(scb){const sc=scb.closest(".band").querySelector(".scroller");const w=sc.firstElementChild.getBoundingClientRect().width+20;sc.scrollBy({left:w*+scb.dataset.sc,behavior:"smooth"});return}
  // booking
  const pt=e.target.closest("[data-pick-t]");if(pt){bk.t=pt.dataset.pickT;renderBk();return}
  const pd=e.target.closest("[data-pick-d]");if(pd){bk.d=pd.dataset.pickD;renderBk();return}
  const pdt=e.target.closest("[data-pick-date]");if(pdt){if(bk.date!==pdt.dataset.pickDate)bk.time="";bk.date=pdt.dataset.pickDate;renderBk();return}
  const ptm=e.target.closest("[data-pick-time]");if(ptm){bk.time=ptm.dataset.pickTime;renderBk();return}
  const mon=e.target.closest("[data-mon]");if(mon){bk.m=new Date(bk.m.getFullYear(),bk.m.getMonth()+ +mon.dataset.mon,1);renderBk();return}
  const go=e.target.closest("[data-goto]");if(go){bk.step=+go.dataset.goto;renderBk();return}
  const b=e.target.closest("[data-bk]");if(b){const act=b.dataset.bk;
    if(act==="back"&&bk.step>1){bk.step--;renderBk()}
    else if(act==="next"){if(bk.step===5&&!bkValidate())return;if(bk.step===6){bkSubmit();return}bk.step++;renderBk()}
    else if(act==="new"){Object.assign(bk,{step:1,t:"",d:"",date:"",time:"",msg:"",done:null});renderBk()}
    const card=$("#bkCard");if(card&&card.getBoundingClientRect().top<70)window.scrollTo({top:card.offsetTop-120,behavior:"smooth"});return}
  // admin
  if(e.target.closest("[data-adm-enter]")){try{sessionStorage.setItem("aur_adm","1")}catch(err){}renderAdmin();return}
  if(e.target.closest("[data-adm-exit]")){try{sessionStorage.removeItem("aur_adm")}catch(err){}renderAdmin();return}
  const at=e.target.closest("[data-adm-tab]");if(at){admTab=at.dataset.admTab;renderAdmin();return}
  const da=e.target.closest("[data-del-appt]");if(da){if(da.dataset.armed!=="1"){da.dataset.armed="1";da.textContent="Confirm delete";return}store.set("aur_appts",store.get("aur_appts",[]).filter(x=>x.id!==da.dataset.delAppt));renderAdmin();toast("Request deleted");return}
  const de=e.target.closest("[data-del-enq]");if(de){if(de.dataset.armed!=="1"){de.dataset.armed="1";de.textContent="Confirm delete";return}store.set("aur_enq",store.get("aur_enq",[]).filter(x=>x.id!==de.dataset.delEnq));renderAdmin();return}
  if(e.target.closest("[data-cfg-reset]")){CFG=Object.assign({},DEFAULT_CFG);store.set("aur_cfg",{});renderChrome();renderAdmin();toast("Settings reset to placeholders");return}
});
document.addEventListener("input",e=>{
  const ba=e.target.closest(".ba");if(ba&&e.target.type==="range"){setBA(ba,+e.target.value);return}
  const f=e.target.dataset.bkf;if(f){bk[f]=e.target.type==="checkbox"?e.target.checked:e.target.value;const fl=e.target.closest(".field");if(fl&&fl.classList.contains("err")){fl.classList.remove("err");fl.querySelector(".em").textContent=""}return}
  if(e.target.id==="bsearch"){bq=e.target.value;bp=1;renderBlogList();return}
  if(e.target.id==="admQ"){admQ=e.target.value;$("#admList").innerHTML=apptList(store.get("aur_appts",[]));return}
  const fl=e.target.closest(".field.err");if(fl){fl.classList.remove("err");const em=fl.querySelector(".em");if(em)em.textContent=""}
});
document.addEventListener("change",e=>{
  if(e.target.dataset.bkf==="consent"){bk.consent=e.target.checked;return}
  if(e.target.id==="sa-files"){const th=$("#saThumbs");th.innerHTML="";[...e.target.files].slice(0,3).forEach(file=>{if(!file.type.startsWith("image/"))return;const im=document.createElement("img");im.alt="Selected photo";im.src=URL.createObjectURL(file);th.appendChild(im)});return}
  if(e.target.id==="admS"){admS=e.target.value;$("#admList").innerHTML=apptList(store.get("aur_appts",[]));return}
  const st=e.target.dataset.status;if(st){const l=store.get("aur_appts",[]);const r=l.find(x=>x.id===st);if(r){r.status=e.target.value;store.set("aur_appts",l);toast(`Marked ${r.status}`)}}
});
// before/after drag
let baDrag=null;
document.addEventListener("pointerdown",e=>{const ba=e.target.closest(".ba");if(!ba)return;baDrag=ba;const mv=ev=>{const r=ba.getBoundingClientRect();setBA(ba,(ev.clientX-r.left)/r.width*100)};mv(e);baDrag._mv=mv;ba.setPointerCapture&&ba.setPointerCapture(e.pointerId)});
document.addEventListener("pointermove",e=>{if(baDrag&&baDrag._mv){if(e.pointerType==="touch"&&Math.abs(e.movementY)>Math.abs(e.movementX)*1.5)return;baDrag._mv(e)}});
["pointerup","pointercancel"].forEach(n=>document.addEventListener(n,()=>{baDrag=null}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#modal").classList.contains("open"))closeModal();document.body.classList.remove("nav-open")}
  const ba=e.target.closest&&e.target.closest(".ba");if(ba&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){/* native range handles */}
  if(e.target.closest&&e.target.closest(".scroller")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){const sc=e.target.closest(".scroller");sc.scrollBy({left:(e.key==="ArrowRight"?1:-1)*sc.firstElementChild.offsetWidth,behavior:"smooth"})}
});
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".pcard");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");c.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%")}},{passive:true});
document.addEventListener("submit",e=>{
  const f=e.target;e.preventDefault();
  if(f.id==="nlForm"){const v=f.email.value.trim();const msg=$("#nlMsg");if(!vEmail(v)){msg.textContent="Please enter a valid email.";msg.style.color="#e39184";return}const l=store.get("aur_nl",[]);if(l.includes(v.toLowerCase())){msg.textContent="You're already subscribed.";msg.style.color="var(--mute)";return}l.push(v.toLowerCase());store.set("aur_nl",l);f.reset();msg.style.color="var(--champ)";msg.textContent="Thank you — you're on the list.";return}
  if(f.id==="enqForm"){if(!validateForm(f))return;const d=Object.fromEntries(new FormData(f));const rec={id:"ENQ-"+Date.now().toString(36).toUpperCase(),created:new Date().toISOString(),name:d.name.trim(),phone:d.phone.trim(),email:d.email.trim(),interest:d.interest,message:d.message.trim()};const l=store.get("aur_enq",[]);l.push(rec);store.set("aur_enq",l);
    f.outerHTML=`<div class="formcard"><div class="ok-box"><div class="seal">${ic("check")}</div><h3>Thank you, ${esc(rec.name.split(" ")[0])}.</h3><p class="mute" style="margin-top:12px">Your enquiry has been received. Our team will reply by phone or email.</p><p class="small mute">Prototype: stored in this browser. Production saves to Supabase and notifies the clinic.</p></div></div>`;return}
  if(f.id==="saForm"){if(!validateForm(f))return;const d=new FormData(f);const rec={id:"SA-"+Date.now().toString(36).toUpperCase(),created:new Date().toISOString(),name:String(d.get("name")).trim(),phone:String(d.get("phone")).trim(),email:String(d.get("email")).trim(),interest:"Smile assessment: "+d.getAll("concern").join(", "),message:String(d.get("goal")).trim()};const l=store.get("aur_enq",[]);l.push(rec);store.set("aur_enq",l);f.outerHTML=`<div class="formcard"><div class="ok-box"><div class="seal">${ic("smile")}</div><h3>Thank you, ${esc(rec.name.split(" ")[0])}.</h3><p class="mute" style="margin-top:12px">We've received your smile assessment and will contact you with suggested next steps.</p></div></div>`;return}
  if(f.id==="fbForm"){if(!validateForm(f))return;const d=Object.fromEntries(new FormData(f));const l=store.get("aur_fb",[]);l.push({created:new Date().toISOString(),name:d.name.trim(),rating:d.rating,message:d.message.trim()});store.set("aur_fb",l);f.outerHTML=`<div class="formcard"><div class="ok-box"><div class="seal">${ic("heart")}</div><h3>Thank you for your feedback.</h3><p class="mute" style="margin-top:12px">It has been shared privately with our team.</p></div></div>`;return}
  if(f.id==="setForm"){const d=Object.fromEntries(new FormData(f));Object.keys(d).forEach(k=>{d[k]=String(d[k]).trim()});
    if(d.googleRating&&!/^[1-5](\.\d)?$/.test(d.googleRating)){toast("Rating should look like 4.8");return}
    const diff={};Object.keys(DEFAULT_CFG).forEach(k=>{if(k in d&&d[k]!==DEFAULT_CFG[k])diff[k]=d[k]});store.set("aur_cfg",diff);CFG=Object.assign({},DEFAULT_CFG,diff);renderChrome();renderAdmin();toast("Settings saved");return}
});

/* ============ BOOT ============ */
if(MPA&&FILE)$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(!/^(https?:|mailto:|tel:|#|\/\/)/.test(h))a.setAttribute('href',h.replace(/\/(\?|$)/,'/index.html$1'))});
let seen=false;try{seen=sessionStorage.getItem("aur_seen")==="1";sessionStorage.setItem("aur_seen","1")}catch(e){}
if(MPA&&seen){$("#loader").style.display="none";route._ran=true}
renderChrome();fixLinks(document);
if(!MPA)addEventListener("hashchange",route);
window.__aur={resolve:h=>{const r=resolveRoute(h);r.html=r.html.replace(/href="#([^"]+)"/g,(m,x)=>'href="'+pathFor(x)+'"');return r},
  chrome:()=>({top:$("#chrome-top").innerHTML,bot:$("#chrome-bot").innerHTML}),pathFor,
  data:()=>({T:T.map(t=>({s:t.s,n:t.n,d:t.d,c:t.c,faq:t.faq,img:t.img})),TEAM:TEAM.map(m=>({s:m.s,name:m.name,qual:m.qual,spec:m.spec,role:m.role,short:m.short,img:m.img})),POSTS:POSTS.map(p=>({s:p.s,t:p.t,ex:p.ex,date:p.date,c:p.c,img:p.img})),CATS,CASES,CFG,FAQS:simpleFaqs})};
if(!window.__AUR_BUILD)route();
if(!(MPA&&seen))setTimeout(()=>$("#loader").classList.add("done"),matchMedia("(prefers-reduced-motion: reduce)").matches?0:1100);
}
