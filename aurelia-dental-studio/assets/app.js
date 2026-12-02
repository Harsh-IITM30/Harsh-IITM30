const IMG={"hero": "img/hero.jpg", "th_hero": "img/th_hero.jpg", "td_hero": "img/td_hero.jpg", "g_hero": "img/g_hero.jpg", "rv_hero": "img/rv_hero.jpg", "about_hero": "img/about_hero.jpg", "story": "img/story.jpg", "book_hero": "img/book_hero.jpg", "blog_hero": "img/blog_hero.jpg", "contact_hero": "img/contact_hero.jpg", "tooth": "img/tooth.jpg", "tooth2": "img/tooth2.jpg", "care": "img/care.jpg", "td_doc": "img/td_doc.jpg", "x_reception": "img/x_reception.jpg", "x_equipment": "img/x_equipment.jpg", "x_care": "img/x_care.jpg", "building": "img/building.jpg", "x_studio": "img/x_studio.jpg", "doc1": "img/doc1.jpg", "doc2": "img/doc2.jpg", "doc3": "img/doc3.jpg", "tr_checkups": "img/tr_checkups.jpg", "tr_cleaning": "img/tr_cleaning.jpg", "tr_fillings": "img/tr_fillings.jpg", "tr_preventive": "img/tr_preventive.jpg", "tr_whitening": "img/tr_whitening.jpg", "tr_veneers": "img/tr_veneers.jpg", "tr_makeover": "img/tr_makeover.jpg", "tr_bonding": "img/tr_bonding.jpg", "tr_implants": "img/tr_implants.jpg", "tr_crowns": "img/tr_crowns.jpg", "tr_bridges": "img/tr_bridges.jpg", "tr_dentures": "img/tr_dentures.jpg", "tr_aligners": "img/tr_aligners.jpg", "tr_braces": "img/tr_braces.jpg", "tr_rootcanal": "img/tr_rootcanal.jpg", "tr_gum": "img/tr_gum.jpg", "tr_pediatric": "img/tr_pediatric.jpg", "tr_wisdom": "img/tr_wisdom.jpg", "tr_cosmetic": "img/tr_cosmetic.jpg", "bl_teeth": "img/bl_teeth.jpg", "bl_implants": "img/bl_implants.jpg", "bl_whitening": "img/bl_whitening.jpg", "bl_kids": "img/bl_kids.jpg", "bl_floss": "img/bl_floss.jpg", "bl_preventive": "img/bl_preventive.jpg", "bl_veneers": "img/bl_veneers.jpg", "smile_wide": "img/smile_wide.jpg", "map": "img/map.jpg"};
{
/* ============ CONFIG — replace with verified clinic details before launch ============ */
const CLINIC={
 phone:'+91 98765 43210', tel:'+919876543210', whatsapp:'919876543210',
 waMsg:'Hello Aurelia Dental Studio, I would like to enquire about an appointment.',
 email:'hello@aureliadental.in',
 address:'123 Wellness Street, New Delhi 110001',
 hours:'Mon – Sat, 9:00 AM – 6:00 PM', hoursShort:'Mon – Sat: 9AM – 6PM',
 mapsUrl:'https://www.google.com/maps/search/?api=1&query=Aurelia+Dental+Studio',
 reviewsUrl:'https://www.google.com/maps/search/?api=1&query=Aurelia+Dental+Studio+reviews',
 rating:null, reviewCount:null, years:null, patients:null, satisfaction:null  // fill from Google Business Profile / verified records
};
const BASE=window.BASE||'';const STATIC=!!window.ROUTE;for(const k in IMG){if(!IMG[k].startsWith('data:'))IMG[k]=BASE+IMG[k]}const I=IMG;Object.assign(I,{smile:I.smile_wide,td_smile:I.tr_whitening,c_impl:I.tr_implants,c_white:I.tr_whitening,c_align:I.tr_aligners,c_root:I.tr_rootcanal,c_cos:I.tr_cosmetic,c_gen:I.tr_checkups,
 t_white:I.tr_whitening,t_cos:I.tr_cosmetic,t_gen:I.tr_checkups,t_impl:I.tr_implants,t_align:I.tr_aligners,t_root:I.tr_rootcanal,implant:I.tr_implants,room:I.care,why:I.td_doc,bookroom:I.book_hero,about:I.about_hero,dentist:I.x_care,
 blogw:I.bl_teeth,cta:I.rv_hero,g_smile:I.smile_wide,d1:I.doc1,d2:I.doc2,d3:I.doc3,meet:I.doc1,dd2:I.doc2,dd3:I.doc3,b1:I.bl_teeth,b2:I.bl_implants,b3:I.bl_whitening,b4:I.bl_kids});
const TIMG={'dental-checkups':'tr_checkups','professional-cleaning':'tr_cleaning','fillings':'tr_fillings','preventive-dentistry':'tr_preventive','teeth-whitening':'tr_whitening','dental-veneers':'tr_veneers','smile-makeovers':'tr_makeover','cosmetic-bonding':'tr_bonding','dental-implants':'tr_implants','dental-crowns':'tr_crowns','dental-bridges':'tr_bridges','dentures':'tr_dentures','clear-aligners':'tr_aligners','traditional-braces':'tr_braces','root-canal':'tr_rootcanal','gum-treatment':'tr_gum','pediatric-dentistry':'tr_pediatric','wisdom-tooth-removal':'tr_wisdom'};
const TBA={'teeth-whitening':'whitening','dental-implants':'implants','dental-veneers':'veneers','smile-makeovers':'makeover','clear-aligners':'aligners','traditional-braces':'aligners','cosmetic-bonding':'gap','dental-crowns':'crowns','dental-bridges':'implants','fillings':'chipped','gum-treatment':'gum'};
const ic={
 arrow:'<svg viewBox="0 0 24 24" class="ico"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 check:'<svg viewBox="0 0 24 24" class="ico" style="stroke-width:2"><path d="M5 12l5 5 9-10"/></svg>',
 plus:'<svg viewBox="0 0 24 24" class="ico"><path d="M12 5v14M5 12h14"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 starO:'<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.4" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 tooth:'<svg class="ico" viewBox="0 0 48 52"><use href="#tooth"/></svg>',
 user:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 chip:'<svg class="ico" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
 heart:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>',
 sofa:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/></svg>',
 shield:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 eye:'<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 pin:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 clock:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 phone:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 mail:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 chat:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg>',
 google:'<svg viewBox="0 0 24 24" width="26" height="26"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6z"/><path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.2 13.6a6 6 0 0 1 0-3.8V7.1H2.7a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M12 6c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.7 7.1l3.5 2.7C7 7.8 9.3 6 12 6z"/></svg>',
 lr:'<svg viewBox="0 0 24 24" class="ico" style="stroke-width:1.8"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>'
};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let relink=()=>{};
const parallax=()=>{if(reduce)return;const vh=innerHeight;document.querySelectorAll('#app .photo,#app .phero .ph,#app .cta .tph,#app .dport').forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const off=(r.top+r.height/2-vh/2)/vh;c.style.setProperty('--py',(off*-34).toFixed(1)+'px')})};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const leaf=(st,cls='')=>`<svg class="leaf ${cls}" style="${st}"><use href="#branch"/></svg>`;

/* ============ CONTENT ============ */
const CATS=[
 {id:'general',name:'General Dentistry',blurb:'Routine care that keeps teeth and gums healthy for life.',img:'t_gen'},
 {id:'cosmetic',name:'Cosmetic Dentistry',blurb:'Refined, natural-looking improvements to the colour, shape and harmony of your smile.',img:'t_cos'},
 {id:'restorative',name:'Restorative Dentistry',blurb:'Rebuilding comfort and function when teeth are damaged or missing.',img:'t_impl'},
 {id:'ortho',name:'Orthodontics',blurb:'Gradual, guided alignment for straighter, healthier bites.',img:'t_align'},
 {id:'special',name:'Specialized Care',blurb:'Focused treatment for pain, gum health, children and wisdom teeth.',img:'t_root'}
];
const T=[
 ['dental-checkups','Dental Checkups','general','t_gen','A thorough examination of teeth, gums and bite.','A regular checkup lets your dentist spot early changes — decay, gum inflammation, worn fillings — while they are still simple to manage.',['Early detection of problems','A clear picture of your oral health','Personalised home-care advice','Peace of mind']],
 ['professional-cleaning','Professional Cleaning','general','smile','Gentle removal of plaque and tartar for a fresher smile.','Even with careful brushing, hardened tartar builds up in places a toothbrush cannot reach. A professional clean removes it and polishes away surface stains.',['Removes tartar and surface stains','Supports healthier gums','Fresher breath','Smoother, polished feel']],
 ['fillings','Fillings','general','t_cos','Tooth-coloured restorations for cavities and small fractures.','When decay or a small chip affects a tooth, a filling restores its shape and seals it against further damage. Tooth-coloured materials blend with your natural enamel.',['Stops decay progressing','Natural, tooth-coloured finish','Restores comfortable chewing','Preserves natural tooth structure']],
 ['preventive-dentistry','Preventive Dentistry','general','dentist','Sealants, fluoride and guidance that stop problems early.','Prevention is the most comfortable dentistry there is. We combine professional care with practical habits that protect your teeth between visits.',['Fewer invasive treatments','Protection for vulnerable teeth','Habits tailored to you','Suitable for all ages']],
 ['teeth-whitening','Teeth Whitening','cosmetic','t_white','A brighter, whiter smile with professionally supervised whitening.','Professional whitening lifts stains from food, drinks and time under dental supervision, so your gums and enamel are looked after throughout.',['Brighter, more even shade','Supervised for comfort and safety','Shade goals agreed in advance','Option of in-studio or take-home care']],
 ['dental-veneers','Dental Veneers','cosmetic','smile','Thin, custom shells that refine shape, colour and symmetry.','Veneers are crafted to sit over the front of selected teeth, softening chips, gaps or discolouration. Each one is designed around your face and smile line.',['Custom-designed for your smile','Address chips, gaps and stains','Natural light reflection','Previewed before treatment']],
 ['smile-makeovers','Smile Makeovers','cosmetic','hero','A combined plan to transform the overall look of your smile.','A smile makeover brings together several treatments — such as whitening, veneers or alignment — into one considered plan built around your goals.',['One coordinated plan','Designed around your features','Phased to suit your schedule','Clear communication at every step']],
 ['cosmetic-bonding','Cosmetic Bonding','cosmetic','t_cos','Sculpted composite to repair chips and close small gaps.','Bonding uses tooth-coloured resin, shaped and polished directly on the tooth, to refine small imperfections conservatively.',['Conservative approach','Often completed in a single visit','Blends with natural teeth','Repairs chips and small gaps']],
 ['dental-implants','Dental Implants','restorative','implant','A lasting solution for missing teeth, designed to look natural.','A dental implant replaces the root of a missing tooth and supports a crown designed to look, feel and function like a natural tooth. Suitability is assessed at consultation.',['Natural appearance','Comfortable, confident chewing','Helps preserve surrounding bone','No reliance on neighbouring teeth']],
 ['dental-crowns','Dental Crowns','restorative','t_impl','Custom caps that protect and restore weakened teeth.','A crown covers a tooth that is cracked, heavily filled or root-treated, restoring its strength and appearance.',['Protects weakened teeth','Restores natural shape','Colour-matched finish','Comfortable bite']],
 ['dental-bridges','Dental Bridges','restorative','t_root','A fixed replacement for one or more missing teeth.','A bridge fills a gap by anchoring a replacement tooth to its neighbours, restoring your smile and bite.',['Fixed, non-removable','Restores your smile line','Helps keep teeth from drifting','Natural appearance']],
 ['dentures','Dentures','restorative','g_smile','Comfortable, natural-looking full or partial dentures.','Modern dentures are designed for comfort, fit and a natural smile, and can also be combined with implants for added stability.',['Restore a full smile','Custom fit and shade','Full or partial options','Implant-supported options available']],
 ['clear-aligners','Clear Aligners','ortho','t_align','Straighten your teeth discreetly with removable aligners.','Clear aligners are a series of nearly invisible trays that move teeth gradually. They are removable for eating and cleaning, and your dentist will assess whether they suit your case.',['Discreet and removable','Easy to keep clean','Digitally planned movement','Regular progress reviews']],
 ['traditional-braces','Traditional Braces','ortho','smile','Reliable fixed braces for precise tooth movement.','Fixed braces remain a dependable option for many alignment needs, especially more complex bites.',['Precise control of movement','Suitable for complex cases','No trays to remember','Regular adjustments']],
 ['root-canal','Root Canal Treatment','special','t_root','Relieve pain and save your natural tooth.','When the inner pulp of a tooth becomes inflamed or infected, root canal treatment removes it, cleans the canals and seals the tooth — aiming to relieve pain and keep your natural tooth.',['Relieves tooth pain','Saves your natural tooth','Performed with local anaesthesia','Restored with a filling or crown']],
 ['gum-treatment','Gum Treatment','special','dentist','Care for bleeding, receding or inflamed gums.','Healthy gums are the foundation of a healthy smile. We assess gum health carefully and treat inflammation before it affects the supporting bone.',['Reduces inflammation and bleeding','Protects supporting bone','Fresher breath','Ongoing maintenance plan']],
 ['pediatric-dentistry','Pediatric Dentistry','special','blogw','Gentle, reassuring dental care for children.','We help children feel at ease in the dental chair, building positive habits and protecting growing teeth.',['A calm, friendly first experience','Preventive care for growing teeth','Guidance for parents','Early orthodontic screening']],
 ['wisdom-tooth-removal','Wisdom Tooth Removal','special','room','Careful assessment and removal of problem wisdom teeth.','Not every wisdom tooth needs removing. When one is causing pain, crowding or infection, we plan its removal carefully with imaging and clear aftercare.',['Relief from pressure and pain','Careful imaging and planning','Clear aftercare guidance','Prevents future complications']]
].map(([slug,name,cat,img,short,intro,benefits])=>({slug,name,cat,img:TIMG[slug]||img,short,intro,benefits,ba:TBA[slug]}));
const tBy=s=>T.find(t=>t.slug===s);
const FEATURED=['dental-implants','teeth-whitening','clear-aligners','root-canal','smile-makeovers','dental-checkups'];
const HOME6=[['dental-implants','Dental Implants','c_impl'],['teeth-whitening','Teeth Whitening','c_white'],['clear-aligners','Clear Aligners','c_align'],['root-canal','Root Canal Treatment','c_root'],['smile-makeovers','Cosmetic Dentistry','c_cos'],['dental-checkups','General Dentistry','c_gen']];
const STEPS={
 general:[['Consultation','We listen to your concerns and review your history.'],['Examination','A careful look at teeth and gums, with imaging if needed.'],['Treatment','Gentle care, explained before we begin.'],['Home-care plan','Practical advice and your next review date.']],
 cosmetic:[['Consultation','We discuss what you would like to change and why.'],['Smile design','Shade, shape and proportions are planned and previewed.'],['Treatment','Your plan is carried out with precision and comfort.'],['Review','We check the result and talk through upkeep.']],
 restorative:[['Consultation','Assessment of your teeth, gums and bite.'],['Treatment plan','Imaging and a clear plan, with options explained.'],['Restoration','Your tooth is restored or replaced with care.'],['Fitting & review','Final fit, bite check and aftercare guidance.']],
 ortho:[['Consultation','We assess your bite and alignment goals.'],['Digital planning','Your tooth movement is mapped out.'],['Treatment','Aligners or braces guide teeth gradually.'],['Retention','Retainers help keep your new smile in place.']],
 special:[['Assessment','We pinpoint the cause of your symptoms.'],['Diagnosis & plan','You will understand what is happening and why.'],['Treatment','Carried out gently, with comfort as a priority.'],['Aftercare','Written guidance and follow-up as needed.']]
};
const CONCERNS={general:['Sensitivity or discomfort','Bleeding gums','Overdue for a check-up'],cosmetic:['Stained or discoloured teeth','Chips, gaps or uneven edges','Feeling self-conscious when smiling'],restorative:['Missing or broken teeth','Difficulty chewing','Old or failing restorations'],ortho:['Crowded or crooked teeth','Gaps between teeth','Bite that feels uneven'],special:['Persistent tooth pain','Swelling or tenderness','Pain at the back of the mouth']};
const DOCS=[ // sample team profiles from the design reference — replace with your dentists' verified details
 {slug:'neha-sharma',name:'Dr. Neha Sharma',q:'MDS, Prosthodontics',sp:'Implants & restorative care',img:'d1',role:'Lead Prosthodontist',
  bio:['Dr. Neha Sharma focuses on rebuilding comfortable, natural-looking smiles — from single crowns to full-mouth implant restorations.','She is known for unhurried consultations, clear explanations and careful digital planning, so every patient understands their options before treatment begins.'],
  focus:['dental-implants','dental-crowns','dental-bridges','dentures','smile-makeovers','dental-veneers'],
  edu:[['MDS, Prosthodontics','Postgraduate dental training'],['BDS','Undergraduate dental degree'],['Implantology','Advanced continuing education']],
  lang:['English','Hindi'],days:'Mon, Wed, Fri, Sat',quote:'A restoration should feel like it was always yours.'},
 {slug:'arjun-mehta',name:'Dr. Arjun Mehta',q:'MDS, Orthodontics',sp:'Aligners & braces',img:'d2',role:'Orthodontist',
  bio:['Dr. Arjun Mehta guides teens and adults towards straighter, healthier bites with clear aligners and modern braces.','He combines digital smile planning with regular, friendly progress reviews, making treatment easy to fit around busy lives.'],
  focus:['clear-aligners','traditional-braces','preventive-dentistry','dental-checkups'],
  edu:[['MDS, Orthodontics','Postgraduate dental training'],['BDS','Undergraduate dental degree'],['Clear aligner therapy','Certified provider training']],
  lang:['English','Hindi','Gujarati'],days:'Tue, Thu, Sat',quote:'Small, steady movements make the most confident smiles.'},
 {slug:'rohan-nair',name:'Dr. Rohan Nair',q:'MDS, Endodontics',sp:'Root canal & specialised care',img:'d3',role:'Endodontist',
  bio:['Dr. Rohan Nair specialises in relieving tooth pain and saving natural teeth through gentle, precise root canal treatment.','Patients appreciate his calm manner, his focus on comfort and the time he takes to explain every step.'],
  focus:['root-canal','gum-treatment','wisdom-tooth-removal','fillings','pediatric-dentistry'],
  edu:[['MDS, Endodontics','Postgraduate dental training'],['BDS','Undergraduate dental degree'],['Microscope endodontics','Advanced continuing education']],
  lang:['English','Hindi','Malayalam'],days:'Mon – Fri',quote:'Saving a natural tooth is always worth the care it takes.'}
];
const dBy=s=>DOCS.find(d=>d.slug===s);
const DOC_FOR={restorative:0,cosmetic:0,ortho:1,special:2,general:2};
const POSTS=[
 {slug:'essential-tips-healthy-teeth',title:'5 Essential Tips for Healthy Teeth',cat:'Oral Health',img:'bl_teeth',min:5,date:'2026-11-12',ex:'Simple daily habits that make the biggest difference to your teeth and gums.',
  body:[['Brush thoroughly, twice a day','Use a soft-bristled brush and fluoride toothpaste, angling the bristles toward the gumline. Two minutes is the usual guidance — longer than most people expect.'],['Clean between your teeth','Floss or interdental brushes reach the surfaces a toothbrush misses, where plaque often collects.'],['Be mindful of sugar frequency','How often you have sugary food and drinks matters as much as how much. Keeping sweets to mealtimes gives teeth time to recover.'],['Drink water','Water helps rinse away food particles and keeps your mouth comfortable.'],['Keep regular dental visits','Routine checkups and cleaning help catch small issues early. Your dentist will recommend an interval that suits you.']],rel:['dental-checkups','professional-cleaning']},
 {slug:'understanding-dental-implants',title:'Understanding Dental Implants',cat:'Dental Implants',img:'bl_implants',min:6,date:'2026-11-12',ex:'What an implant is, how it works and who it may suit.',
  body:[['What is a dental implant?','An implant is a small post placed in the jawbone to replace the root of a missing tooth. It supports a crown, bridge or denture.'],['Who may be suitable?','Suitability depends on your general health, gum health and the bone available. A consultation with imaging is the only way to know.'],['What does the process involve?','Treatment usually involves assessment, planning, placement, a healing period and fitting of the final tooth. Your dentist will explain your own timeline.'],['Caring for implants','Implants need the same daily care as natural teeth, plus regular professional reviews.']],rel:['dental-implants','dental-crowns']},
 {slug:'how-to-whiten-teeth-safely',title:'How to Whiten Your Teeth Safely',cat:'Teeth Whitening',img:'bl_whitening',min:4,date:'2026-11-12',ex:'Why supervised whitening matters and what to expect.',
  body:[['Why teeth change colour','Coffee, tea, red wine, tobacco and natural ageing can all darken teeth over time.'],['Why supervision matters','A dentist checks that whitening is suitable for you and that existing fillings or gum health will not be affected.'],['Sensitivity','Some people notice temporary sensitivity. Your dentist can adjust your approach to keep you comfortable.'],['Keeping results fresh','Good oral hygiene and moderating staining drinks help maintain your shade.']],rel:['teeth-whitening','professional-cleaning']},
 {slug:'first-dental-visit-children',title:"Your Child's First Dental Visit",cat:"Children's Dental Health",img:'bl_kids',min:4,date:'2026-11-05',ex:'How to prepare little ones for a positive first experience.',
  body:[['When to start','Many dentists suggest a first visit around the time the first teeth appear. Ask us what is right for your child.'],['Making it positive','Keep language simple and calm, and read a story about visiting the dentist beforehand.'],['What happens','A short, gentle look at the teeth, a chat with parents about brushing and diet, and plenty of encouragement.']],rel:['pediatric-dentistry','preventive-dentistry']},
 {slug:'flossing-made-simple',title:'Flossing Made Simple',cat:'Dental Hygiene',img:'bl_floss',min:3,date:'2026-10-28',ex:'A quick guide to cleaning between your teeth properly.',
  body:[['Choose your tool','String floss, floss picks and interdental brushes all work — the best one is the one you will use.'],['Technique','Curve the floss around each tooth in a C-shape and glide gently beneath the gumline.'],['Bleeding when you start?','Light bleeding at first is common and often settles with consistent cleaning. If it persists, book a check.']],rel:['gum-treatment','professional-cleaning']},
 {slug:'preventive-care-guide',title:'A Guide to Preventive Dental Care',cat:'Preventive Care',img:'bl_preventive',min:5,date:'2026-10-20',ex:'How prevention keeps treatment simple and comfortable.',
  body:[['What prevention includes','Checkups, professional cleaning, fluoride, sealants and personalised home-care advice.'],['Why it matters','Small problems found early are usually simpler to treat.'],['Building a routine','We help you create habits that fit your life.']],rel:['preventive-dentistry','dental-checkups']},
 {slug:'veneers-vs-bonding',title:'Veneers or Bonding: Which Is Right for You?',cat:'Cosmetic Dentistry',img:'bl_veneers',min:5,date:'2026-10-14',ex:'Comparing two popular ways to refine your smile.',
  body:[['Cosmetic bonding','Composite resin is shaped directly on the tooth. It is conservative and often completed in one visit.'],['Veneers','Custom shells are crafted to cover the front surface of teeth, offering a more comprehensive change.'],['Choosing','Your goals, tooth condition and budget all play a part. A consultation helps you compare options honestly.']],rel:['dental-veneers','cosmetic-bonding']}
];
const BLOGCATS=['All','Oral Health','Dental Implants','Cosmetic Dentistry','Teeth Whitening',"Children's Dental Health",'Dental Hygiene','Preventive Care'];
const FAQ_HOME=[['Do I need an appointment?','We recommend booking ahead so we can give you unhurried time. For urgent dental pain, call us and we will do our best to see you promptly.'],['What treatments do you offer?','We offer general, cosmetic, restorative, orthodontic and specialised care — from checkups and cleaning to implants, aligners and root canal treatment. See the full list on our Treatments page.'],['Do you offer dental implants?','Yes. Your dentist will assess your suitability with a consultation and imaging, and explain every option available to you.'],['How can I book a consultation?','Use our online appointment request, call us, or message us on WhatsApp. Online requests are confirmed by our team.'],['Where is the clinic located?',`We are at ${CLINIC.address}. Directions are on our Contact page.`]];
const fmtDate=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};

/* ============ SHARED BLOCKS ============ */
const sHead=(eb,h,lead,center=true)=>`<div class="head ${center?'center':''} rv-in"><div class="eyebrow">${eb}</div><h2>${h}</h2>${lead?`<p class="lead" style="margin-top:14px">${lead}</p>`:''}</div>`;
const tcard=t=>`<a class="tcard rv-in" href="#treatment-${t.slug}"><div class="im"><img src="${I[t.img]}" alt="${esc(t.name)} at Aurelia Dental Studio" loading="lazy"><span class="tag">${CATS.find(c=>c.id===t.cat).name.replace(' Dentistry','')}</span></div><div class="bd"><h3>${t.name}</h3><p>${t.short}</p><span class="link">Learn more ${ic.arrow}</span></div></a>`;
const docCard=(d,rect)=>rect?`<div class="dcard rv-in"><div class="im"><img src="${I[d.img]}" alt="Portrait of ${esc(d.name)}" loading="lazy"></div><div class="bd"><h3>${d.name}</h3><div class="q">${d.sp}</div><p>${d.q}</p><a class="link" href="#dentist-${d.slug}">View profile ${ic.arrow}</a></div></div>`:`<div class="doc rv-in"><div class="av"><img src="${I[d.img]}" alt="Portrait of ${esc(d.name)}"></div><h3>${d.name}</h3><div class="q">${d.q}</div><p>${d.sp}</p><a class="btn ghost" href="#dentist-${d.slug}" style="min-height:42px">View profile</a></div>`;
const baSlider=(label,c)=>`<div class="ba" style="--p:50%"><img src="${BASE}ba/${c}-after.jpg" alt="${label} — after (illustrative demo)" loading="lazy"><img class="before" src="${BASE}ba/${c}-before.jpg" alt="${label} — before (illustrative demo)" loading="lazy"><div class="bar"></div><div class="knob">${ic.lr}</div><span class="lb l1">Before</span><span class="lb l2">After</span><input type="range" min="0" max="100" value="50" aria-label="Compare before and after, ${label}"></div>`;
const reviewSlots=n=>Array.from({length:n},()=>`<div class="rv rv-in"><div class="stars">${ic.starO.repeat(5)}</div><div class="lines"><span></span><span></span><span></span></div><div class="who"><i>${ic.google.replace('26','18').replace('26','18')}</i><span>Verified Google review appears here</span></div></div>`).join('');
const gBadge=()=>`<div class="gbadge rv-in">${ic.google}<div><div class="g">${CLINIC.rating?CLINIC.rating+' / 5':'Google Reviews'}</div><div class="muted" style="font-size:13px">${CLINIC.reviewCount?`From ${CLINIC.reviewCount} verified reviews`:'Rating syncs from your Google Business Profile'}</div></div><a class="btn" href="${CLINIC.reviewsUrl}" target="_blank" rel="noopener">Read reviews on Google ${ic.arrow}</a></div>`;
const ctaBand=(h='Your Smile Deserves Exceptional Care.',p='Take the first step towards a healthier, more confident smile.',img='tooth',kind='tooth',size='')=>{const art=kind==='outline'?`<svg class="otooth" viewBox="0 0 48 52"><use href="#tooth"/></svg>`:kind==='photo'?`<div class="ph"><img src="${I[img]}" alt="Smiling patient at Aurelia Dental Studio"></div>`:`<div class="tph"><img src="${I[img]}" alt=""></div>`;return `<section class="cta band ${size}">${leaf('left:-40px;bottom:-30px;width:240px','sway')}<div class="wrap rel"><div class="rv-in"><h2>${h}</h2><p style="margin:14px 0 26px;max-width:44ch">${p}</p><div style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn gold" href="#book-appointment">Book Appointment ${ic.arrow}</a><a class="btn light" data-tel>${ic.phone.replace('ico"','ico" style="width:16px"')} Call us</a></div></div><div class="rv-in artbox">${art}</div></div></section>`};
const faqBlock=items=>`<div class="faq">${items.map(([q,a],i)=>`<details class="rv-in" ${i===0?'open':''}><summary>${q}<i>${ic.plus}</i></summary><div class="a">${a}</div></details>`).join('')}</div>`;
const mapSvg=()=>`<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="400" fill="#EEE8DA"/><g fill="#DCE4D5"><path d="M0 260c80-20 120 30 200 10s140-70 210-50 120 40 190 20v160H0z"/><circle cx="470" cy="90" r="60"/><rect x="40" y="40" width="120" height="80" rx="14"/></g><path d="M0 330c120-40 200 10 300-30s200-30 300-60" fill="none" stroke="#c9dbe0" stroke-width="18"/><g stroke="#fff" stroke-linecap="round" fill="none"><path d="M-10 180h620M300 -10v420M80 -10l140 420M600 60L0 300" stroke-width="12"/><path d="M0 100h600M0 250h600M150 0v400M450 0v400M520 0L380 400" stroke-width="5"/></g><g transform="translate(300 180)"><circle r="34" fill="#173B29" opacity=".12"/><path d="M0 8c-12-12-20-20-20-30a20 20 0 0 1 40 0c0 10-8 18-20 30z" fill="#173B29"/><circle cy="-22" r="7" fill="#C6A46A"/></g></svg>`;
const locationBlock=()=>`<div class="locgrid">${[['pin','Our clinic',CLINIC.address],['clock','Opening hours',CLINIC.hours],['phone','Call us',`<a data-tel>${CLINIC.phone}</a>`]].map(([i,b,p])=>`<div class="rv-in"><i>${ic[i]}</i><div><b>${b}</b><p>${p}</p></div></div>`).join('')}</div><div class="map rv-in"><img src="${I.map}" alt="Map showing the clinic location" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div class="card"><b style="font-family:var(--serif);font-size:20px">Aurelia Dental Studio</b><p class="muted" style="margin:4px 0 12px">${CLINIC.address}</p><a class="btn" href="${CLINIC.mapsUrl}" target="_blank" rel="noopener" style="min-height:42px">Get directions ${ic.arrow}</a></div></div><p class="note" style="margin-top:10px">Map preview — the live Google Maps embed is added once the clinic's address is confirmed.</p>`;
const pageHero=(crumb,title,sub,img,extra='')=>`<section class="phero">${leaf('left:-50px;top:-20px;width:220px;transform:rotate(180deg) scaleX(-1)','sway')}<div class="wrap rel"><div class="rv-in"><div class="crumbs"><a href="#home">Home</a><span>/</span>${crumb}</div><h1>${title}</h1><p class="lead" style="margin-top:16px">${sub}</p>${extra}</div><div class="ph rv-in"><img src="${I[img]}" alt="${esc(title.replace(/<[^>]+>/g,''))}"></div></div></section>`;
const blogCard=p=>`<a class="bcard rv-in" href="#blog-${p.slug}"><div class="im"><img src="${I[p.img]}" alt="${esc(p.title)}" loading="lazy"><span class="tag" style="position:absolute;top:14px;left:14px;background:rgba(248,244,234,.94);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:600;color:var(--forest)">${esc(p.cat)}</span></div><div class="bd"><div class="meta"><span>${fmtDate(p.date)}</span><span>·</span><span>${p.min} min read</span></div><h3>${esc(p.title)}</h3><p>${esc(p.ex)}</p><span class="link">Read more ${ic.arrow}</span></div></a>`;

/* ============ PAGES ============ */
const P={};
P.home=()=>`
<section class="hero">
 ${leaf('left:-60px;top:70px;width:260px;transform:rotate(160deg) scaleX(-1);opacity:.2','sway')}
 <div class="wrap rel">
  <div class="rv-in">
   <div class="eyebrow">Premium dental care</div>
   <h1>A Healthier Smile Starts With <em>Exceptional Care.</em></h1>
   <p class="lead">Advanced dentistry. Personalized care. A confident you.</p>
   <div class="btns"><a class="btn" href="#book-appointment">Book Appointment ${ic.arrow}</a><a class="btn ghost" href="#treatments">Explore Treatments</a></div>
  </div>
  <div class="himgbox rv-in">
   <div class="heroimg"><img id="parallax" src="${I.hero}" alt="Smiling woman with a healthy, natural smile"></div>
   <div class="badge">${ic.shield}<span><b>Gentle by design</b>Comfort-first care in a calm studio</span></div>
   ${leaf('right:-50px;bottom:-30px;width:180px;opacity:.22;transform:scaleX(-1)','sway')}
  </div>
 </div>
 <div class="wrap rel tb"><div class="trustbar rv-in">
  <div>${ic.google}<span><b>${CLINIC.rating?CLINIC.rating+'/5':'Google'}</b>${CLINIC.rating?'Google rating':'Reviews'}</span></div>
  <div><svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/></svg><span><b>${CLINIC.years?CLINIC.years+'+ years':'Experienced'}</b>${CLINIC.years?'of excellence':'dental team'}</span></div>
  <div>${ic.chip}<span><b>Advanced</b>technology</span></div>
  <div>${ic.sofa}<span><b>Comfortable</b>clinic</span></div>
 </div></div>
</section>
<section class="band">${leaf('right:-40px;top:20px;width:200px;transform:scaleX(-1)')}<div class="wrap rel">
 ${sHead('Our treatments','Exceptional Care for Every Smile.','Comprehensive dental solutions for every smile.')}
 <div class="mini">${HOME6.map(([s,n,img])=>`<a class="rv-in" href="#treatment-${s}"><div class="im"><img src="${I[img]}" alt="${n}" loading="lazy"><i>${ic.tooth}</i></div><b>${n}</b><small>${tBy(s).short.split(' ').slice(0,5).join(' ')}…</small></a>`).join('')}</div>
 <div class="center" style="margin-top:44px"><a class="btn" href="#treatments">View All Treatments ${ic.arrow}</a></div>
</div></section>
<section class="band cream">${leaf('left:-40px;bottom:-30px;width:200px')}<div class="wrap split rel">
 <div class="photo tall rv-in"><img src="${I.care}" alt="Bright, plant-filled reception at Aurelia" loading="lazy"><div class="stat"><b>Calm by design</b>Natural light, quiet rooms and unhurried appointments.</div></div>
 <div class="rv-in"><div class="eyebrow">Why choose Aurelia?</div><h2>Care That Goes Beyond Your Smile.</h2><p class="lead" style="margin-top:14px">Modern technology. Personalised treatment. A comfortable experience.</p>
  <ul class="ticks">${[['Experienced dental professionals','A team that listens before it treats.'],['Modern equipment','Precise diagnostics and comfortable care.'],['Personalized treatment plans','Options explained clearly, at your pace.'],['Comfortable environment','A studio designed to feel calm.'],['Transparent communication','No surprises — every step discussed.']].map(([b,s])=>`<li><i>${ic.check}</i><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul>
  <a class="btn ghost" href="#about">Learn more about us ${ic.arrow}</a></div>
</div></section>
<section class="band"><div class="wrap">
 ${sHead('Meet our dentists','Experienced. Compassionate. Dedicated.','')}
 <div class="grid g3">${DOCS.map(d=>docCard(d)).join('')}</div>
 <p class="note center" style="margin-top:20px">Sample team profiles shown — replace with your dentists' verified names and qualifications.</p>
</div></section>
<section class="band sagebg"><div class="wrap">
 ${sHead('Before &amp; after','Real Smiles. Beautiful Transformations.','Drag the handle to compare.')}
 <div class="grid g3">${[['Teeth Whitening','whitening'],['Smile Makeover','makeover'],['Porcelain Veneers','veneers']].map(([l,img],i)=>`<div class="rv-in">${baSlider(l,img)}<div class="bacap"><b>${l}</b><span class="pill">Demo</span></div></div>`).join('')}</div>
 <p class="note center" style="margin-top:22px">Illustrative demo cases. A live clinic site shows only consented patient photographs.</p>
 <div class="center" style="margin-top:26px"><a class="btn" href="#smile-gallery">View Smile Gallery ${ic.arrow}</a></div>
</div></section>
<section class="band">${leaf('right:-30px;bottom:-20px;width:180px;transform:scaleX(-1)')}<div class="wrap rel">
 ${sHead('Patient testimonials','What Our Patients Say','')}
 ${gBadge()}
 <div class="grid g3">${reviewSlots(3)}</div>
 <p class="note center" style="margin-top:20px">Only genuine reviews from your Google Business Profile are shown — none are written for you.</p>
</div></section>
<section class="band cream"><div class="wrap">
 ${sHead('The clinic experience','A Studio Designed Around You.','From the moment you arrive, every space is designed for calm and comfort.')}
 <div class="exp rv-in"><figure><img src="${I.care}" alt="Reception and waiting lounge" loading="lazy"><figcaption>Reception &amp; lounge</figcaption></figure><figure><img src="${I.x_reception}" alt="Reception desk" loading="lazy"><figcaption>Reception</figcaption></figure><figure><img src="${I.td_doc}" alt="Treatment room" loading="lazy"><figcaption>Treatment rooms</figcaption></figure><figure><img src="${I.x_care}" alt="Dentist caring for a patient" loading="lazy"><figcaption>Gentle care</figcaption></figure><figure><img src="${I.building}" alt="Aurelia Dental Studio building" loading="lazy"><figcaption>Our building</figcaption></figure></div>
</div></section>
${ctaBand('Your Smile Deserves Exceptional Care.','Take the first step towards a healthier, more confident smile.','tooth','tooth')}
<section class="band"><div class="wrap">${sHead('FAQ','Questions, Answered.','')}${faqBlock(FAQ_HOME)}</div></section>
<section class="band cream"><div class="wrap">
 <div class="cathead rv-in"><div><div class="eyebrow">From the journal</div><h2>Latest Articles</h2></div><a class="link" href="#blog">View all articles ${ic.arrow}</a></div>
 <div class="grid g3">${POSTS.slice(0,3).map(blogCard).join('')}</div>
</div></section>
<section class="band"><div class="wrap">${sHead('Visit us','Find Your Way to Aurelia.','')}${locationBlock()}</div></section>`;

P.about=()=>`
${pageHero('<span>About Us</span>','About Aurelia','A legacy of trust, a commitment to care.','about_hero')}
<section class="band"><div class="wrap split">
 <div class="rv-in"><div class="eyebrow">Our story</div><h2>Our Story</h2><p class="lead" style="margin-top:16px">Founded with a vision to redefine dental care, Aurelia Dental Studio helps individuals achieve healthier, more confident smiles.</p><p class="muted">We believe a visit to the dentist should feel calm, unhurried and clear. That belief shapes everything: how our rooms are designed, how we explain treatment, and how we look after you afterwards.</p><a class="btn" href="#book-appointment">Learn more ${ic.arrow}</a></div>
 <div class="photo wide rv-in"><img src="${I.story}" alt="Aurelia dentists reviewing a treatment plan" loading="lazy"></div>
</div></section>
<section class="band cream" style="padding-block:64px"><div class="wrap">${sHead('Our philosophy','Our Philosophy','We believe in gentle care, modern solutions, and a personalised approach to dentistry.')}
 <div class="feats phil">${[['heart','Patient-first care','Your comfort and goals lead every decision.'],['chip','Advanced technology','Contemporary techniques, chosen with care.'],['eye','Transparent care','Clear options and honest advice.'],['shield','Lifetime oral health','Prevention first, for smiles that last.']].map(([i,h,p])=>`<div class="rv-in">${ic[i]}<div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap"><div class="cathead rv-in"><div><div class="eyebrow">Meet our team</div><h2>Meet Our Dentists</h2></div><a class="link" href="#book-appointment">Book with our team ${ic.arrow}</a></div><div class="grid g3">${DOCS.map(d=>docCard(d,true)).join('')}</div><p class="note center" style="margin-top:20px">Sample team profiles shown — replace with verified details.</p></div></section>
<section class="band cream"><div class="wrap grid g2">
 <div class="box rv-in" style="background:var(--forest);color:var(--ivory);border:0;padding:40px"><div class="eyebrow">Mission</div><h3 style="color:var(--ivory);font-size:32px;margin-bottom:12px">Exceptional care, gently given.</h3><p style="color:#cdd7cb;margin:0">To deliver thoughtful, evidence-based dentistry in an environment where every patient feels heard and at ease.</p></div>
 <div class="box rv-in" style="padding:40px"><div class="eyebrow">Vision</div><h3 style="font-size:32px;margin-bottom:12px">Confidence in every smile.</h3><p class="muted" style="margin:0">To be the studio our community trusts for lifelong oral health — known for warmth as much as expertise.</p></div>
</div></section>
<section class="band"><div class="wrap split">
 <div class="rv-in"><div class="eyebrow">Infrastructure &amp; technology</div><h2>Thoughtfully Equipped.</h2><p class="lead" style="margin-top:14px">Our studio pairs a calm atmosphere with modern clinical equipment.</p>
 <ul class="ticks">${[['Digital imaging','Clear diagnostics to explain your treatment.'],['Sterilisation protocols','Rigorous hygiene in every room.'],['Ergonomic treatment rooms','Designed for comfort during longer visits.'],['Digital treatment planning','Visualise your options before you begin.']].map(([b,s])=>`<li><i>${ic.check}</i><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul></div>
 <div class="exp rv-in" style="grid-template-columns:1fr 1fr;grid-template-rows:200px 200px"><figure style="grid-row:span 2"><img src="${I.care}" alt="Reception lounge" loading="lazy"></figure><figure><img src="${I.x_equipment}" alt="Digital scanner" loading="lazy"></figure><figure><img src="${I.td_doc}" alt="Treatment room" loading="lazy"></figure></div>
</div></section>
<section class="band sagebg"><div class="wrap center">${sHead('Credentials','Certifications &amp; Memberships','Registrations and professional memberships will be listed here once verified documents are provided.')}
 <div class="grid g4">${['Dental Council registration','Professional association membership','Infection control certification','Continuing education'].map(t=>`<div class="box rv-in"><div style="color:var(--gold)">${ic.shield.replace('ico"','ico" style="width:34px;height:34px"')}</div><p style="margin:10px 0 0;font-weight:600">${t}</p><span class="note">Pending verification</span></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap">${sHead('Patient voices','Testimonials','')}${gBadge()}<div class="grid g3">${reviewSlots(3)}</div></div></section>
${ctaBand("Let's Build a Healthier Smile Together.",'Book a consultation and meet the team.','hero','photo')}`;

let TF='all';
const TFILT=[['all','All'],['cosmetic','Cosmetic'],['restorative','Restorative'],['ortho','Orthodontic'],['special','Specialized'],['general','General']];
P.treatments=()=>`
${pageHero('<span>Treatments</span>','Our Treatments','Exceptional care for every smile.','th_hero')}
<section class="band" style="padding-top:56px"><div class="wrap">
 <div class="filters center" style="justify-content:center" id="tf">${TFILT.map(([k,n])=>`<button class="chip ${TF===k?'on':''}" data-tf="${k}">${n}</button>`).join('')}</div>
 <div id="tgrid"></div>
</div></section>
${ctaBand('Book a Consultation','Get expert advice from our dental specialists.','tooth2','tooth','slim')}
<section class="band"><div class="wrap split">
 <div class="rv-in"><div class="eyebrow">Why choose Aurelia?</div><h2>Why Choose Aurelia?</h2>
 <div class="tiles" style="margin-top:28px">${[['tooth','Expert dentists'],['chip','Advanced technology'],['heart','Personalised care'],['sofa','Comfortable clinic']].map(([i,h])=>`<div>${ic[i]}<b>${h}</b></div>`).join('')}</div></div>
 <div class="photo wide rv-in"><img src="${I.care}" alt="Aurelia clinic lounge" loading="lazy"></div>
</div></section>`;
const tgRender=()=>{const el=document.getElementById('tgrid');if(!el)return;scrollLoad(el,T.filter(t=>TF==='all'||t.cat===TF),tcard,6,'grid g3')};

const plural=n=>/s$/.test(n.replace(/ Treatment$/,''))?'Are':'Is';
const treatmentPage=s=>{const t=tBy(s);if(!t)return P.notfound();const c=CATS.find(x=>x.id===t.cat);const d=DOCS[DOC_FOR[t.cat]];const rel=T.filter(x=>x.cat===t.cat&&x.slug!==s).slice(0,3);const nm=t.name.replace(/ Treatment$/,'');
 const heroImg=t.slug==='teeth-whitening'?'td_hero':t.hero||t.img;
 return `
<section class="phero">${leaf('right:-40px;bottom:-30px;width:200px;transform:scaleX(-1)','sway')}<div class="wrap rel"><div class="rv-in"><div class="crumbs"><a href="#home">Home</a><span>/</span><a href="#treatments">Treatments</a><span>/</span>${t.name}</div><h1>${t.name}</h1><p class="lead" style="margin-top:14px">${t.short}</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn" href="#book-appointment" data-treat="${t.slug}">Book Appointment ${ic.arrow}</a><a class="btn ghost" data-tel>${ic.phone.replace('ico"','ico" style="width:16px"')} Call now</a></div></div><div class="ph rv-in"><img src="${I[heroImg]}" alt="${esc(t.name)}"></div></div></section>
<section class="band"><div class="wrap split" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
 <div class="rv-in"><div class="eyebrow">${c.name}</div><h2>What ${plural(t.name)} ${nm}?</h2><p class="lead" style="margin-top:16px">${t.intro}</p><a class="link" href="#book-appointment" data-treat="${t.slug}">Ask about suitability ${ic.arrow}</a></div>
 <div class="photo rv-in" style="aspect-ratio:4/3"><img src="${I[t.slug==='teeth-whitening'?'smile_wide':t.img]}" alt="${esc(t.name)} result illustration" loading="lazy"></div>
</div></section>
<section class="band cream" style="padding-block:64px"><div class="wrap">
 <div class="eyebrow rv-in">Benefits</div><h2 class="rv-in" style="margin-bottom:28px">Benefits</h2>
 <div class="tiles four">${t.benefits.map((b,i)=>`<div class="rv-in">${ic[['tooth','heart','shield','eye'][i%4]]}<b>${b}</b></div>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap split">
 <div class="rv-in"><div class="eyebrow">Our procedure</div><h2>Our Procedure</h2><p class="muted" style="margin-top:12px">Every plan is personal — your dentist will explain your own timeline at consultation.</p>
  <ol class="proc">${STEPS[t.cat].map(([h,p],i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><div><b>${h}</b><p>${p}</p></div></li>`).join('')}</ol></div>
 <div class="photo tall rv-in"><img src="${I.td_doc}" alt="Aurelia treatment room" loading="lazy"></div>
</div></section>
<section class="band sagebg"><div class="wrap">
 <div class="center rv-in" style="margin-bottom:34px"><div class="eyebrow">Before &amp; after</div><h2>Before &amp; After</h2></div>
 <div class="baduo">
  <div class="rv-in">${baSlider(t.name,t.ba||'whitening')}<p class="note" style="margin-top:12px">Interactive demo with illustrative imagery. Consented ${t.name.toLowerCase()} cases will be published here. Individual results vary.</p></div>
  <div class="doc rv-in"><div class="eyebrow" style="justify-content:center">Meet our dentist</div><div class="av"><img src="${I[d.img]}" alt="${esc(d.name)}"></div><h3>${d.name}</h3><div class="q">${d.sp}</div><p>${d.q}</p><a class="btn ghost" href="#dentist-${d.slug}" style="min-height:42px">View profile ${ic.arrow}</a><p class="note" style="margin-top:10px">Sample profile</p></div>
 </div>
</div></section>
<section class="band"><div class="wrap grid g3">
 <div class="box rv-in"><h3>Who is it for?</h3><p class="muted" style="margin:0">${t.name} may suit you if you are experiencing the concerns listed here. Suitability is always confirmed after an examination.</p></div>
 <div class="box rv-in"><h3>Common concerns</h3><ul>${CONCERNS[t.cat].map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="box rv-in"><h3>Recovery &amp; aftercare</h3><ul><li>Personal aftercare notes for your treatment</li><li>Follow-up when needed</li><li>Direct contact by phone or WhatsApp</li></ul></div>
</div></section>
<section class="band cream"><div class="wrap">${sHead('FAQs','Frequently Asked Questions','')}${faqBlock([['Is '+t.name.toLowerCase()+' safe?','Your dentist will assess whether this treatment is appropriate for you and explain any considerations before you begin.'],['How long does it take?','This depends on your individual needs. You will receive a clear, personal timeline at your consultation.'],['Is it painful?','Comfort is a priority. Your dentist will explain the options available to keep you comfortable, including local anaesthesia where appropriate.'],['How much does it cost?','Fees depend on your treatment plan. We provide a transparent estimate before any treatment begins.']])}</div></section>
<section class="band"><div class="wrap"><div class="cathead rv-in"><div><div class="eyebrow">Explore more</div><h2>Related Treatments</h2></div><a class="link" href="#treatments">All treatments ${ic.arrow}</a></div><div class="grid g3">${rel.map(tcard).join('')}</div></div></section>
<section class="band sagebg"><div class="wrap">${sHead('Patient testimonials','What Our Patients Say','')}<div class="grid g3">${reviewSlots(3)}</div></div></section>
${ctaBand(t.cat==='cosmetic'?'Ready for a Brighter Smile?':'Ready to Restore Your Smile?','Book your consultation today.',null,'outline','slim')}`};

const dentistPage=s=>{const d=dBy(s);if(!d)return P.notfound();const others=DOCS.filter(x=>x!==d);
 return `<section class="phero dhero">${leaf('right:-40px;bottom:-30px;width:220px;transform:scaleX(-1)','sway')}<div class="wrap rel"><div class="rv-in"><div class="crumbs"><a href="#home">Home</a><span>/</span><a href="#about">About Us</a><span>/</span>${d.name}</div><div class="eyebrow">${d.role}</div><h1>${d.name}</h1><p class="lead" style="margin-top:12px">${d.q} · ${d.sp}</p>
  <div class="dmeta">${[['clock','Available',d.days],['chat','Languages',d.lang.join(', ')]].map(([i,b,v])=>`<div>${ic[i]}<span><b>${b}</b>${esc(v)}</span></div>`).join('')}</div>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px"><a class="btn" href="#book-appointment" data-doc="${esc(d.name)}">Book with ${d.name.replace('Dr. ','Dr. ').split(' ').slice(0,2).join(' ')} ${ic.arrow}</a><a class="btn ghost" data-tel>${ic.phone.replace('ico"','ico" style="width:16px"')} Call the clinic</a></div></div>
  <div class="dport rv-in"><img src="${I[d.img]}" alt="Portrait of ${esc(d.name)}"></div></div></section>
<section class="band"><div class="wrap split" style="align-items:start">
 <div class="rv-in"><div class="eyebrow">About</div><h2>Meet ${d.name.split(' ').slice(0,2).join(' ')}</h2>${d.bio.map(p=>`<p class="lead" style="margin-top:16px">${p}</p>`).join('')}<blockquote class="dquote">“${d.quote}”</blockquote></div>
 <div class="box rv-in"><h3>Education &amp; training</h3><ul class="edu">${d.edu.map(([a,b])=>`<li><i>${ic.shield}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ul><p class="note" style="margin:14px 0 0">Sample profile for demonstration — replace with the dentist's verified qualifications, institutions and registration number.</p></div>
</div></section>
<section class="band cream"><div class="wrap"><div class="cathead rv-in"><div><div class="eyebrow">Areas of focus</div><h2>Treatments ${d.name.split(' ')[1]} Provides</h2></div><a class="link" href="#treatments">All treatments ${ic.arrow}</a></div><div class="grid g3">${d.focus.map(tBy).filter(Boolean).map(tcard).join('')}</div></div></section>
<section class="band"><div class="wrap">${sHead('Patient reviews','What Patients Say About '+d.name.split(' ').slice(0,2).join(' '),'')}<div class="grid g3">${reviewSlots(3)}</div></div></section>
<section class="band cream"><div class="wrap"><div class="cathead rv-in"><div><div class="eyebrow">Our team</div><h2>Meet the Rest of the Team</h2></div><a class="link" href="#about">About Aurelia ${ic.arrow}</a></div><div class="grid g2" style="max-width:820px">${others.map(x=>docCard(x,true)).join('')}</div></div></section>
${ctaBand('Book a Visit With '+d.name.split(' ').slice(0,2).join(' ')+'.','Choose a preferred date and time — our team will confirm your appointment.','tooth','tooth')}`};
let GF='All';
const caseCard=([c,img])=>`<div data-cat="${c}" class="gcase rv-in">${baSlider(c,img)}<div class="bacap"><b>${c}</b><button class="chip" data-lb="${c}" data-img="${img}" style="min-height:36px">Expand</button></div></div>`;
const galRender=()=>{const el=document.getElementById('gal');if(!el)return;scrollLoad(el,CASES.filter(([c])=>GF==='All'||c===GF),caseCard,6,'grid g3')};
const CASES=[['Teeth Whitening','whitening'],['Dental Implants','implants'],['Veneers','veneers'],['Smile Makeovers','makeover'],['Clear Aligners','aligners'],['Veneers','gap'],['Restorative Dentistry','crowns'],['Restorative Dentistry','chipped'],['Smile Makeovers','gum']];
P['smile-gallery']=()=>{const cats=['All','Dental Implants','Teeth Whitening','Veneers','Smile Makeovers','Clear Aligners','Restorative Dentistry'];
 return `${pageHero('<span>Smile Gallery</span>','Smile Gallery','Real smiles. Beautiful transformations.','g_hero')}
<section class="band" style="padding-top:56px"><div class="wrap">
 <div class="filters" id="gf" style="justify-content:center">${cats.map(c=>`<button class="chip ${GF===c?'on':''}" data-gf="${c}">${c}</button>`).join('')}</div>
 <div id="gal"></div>
 <div class="banner rv-in" style="margin-top:26px">${ic.eye}<span>Demo gallery with illustrative imagery. Each published case will use consented patient photographs supplied by the clinic. Results vary from person to person.</span></div>
 <div class="stats rv-in">${[['Happy patients',CLINIC.patients],['Patient satisfaction',CLINIC.satisfaction],['Years of trust',CLINIC.years?CLINIC.years+'+':null]].map(([l,v])=>`<div><span class="stars" style="justify-content:center">${ic.star.repeat(3)}</span><b>${v??'—'}</b><small>${l}</small></div>`).join('')}</div>
 <p class="note center">Figures appear once verified by the clinic.</p>
</div></section>
${ctaBand('Your Dream Smile Is Closer Than You Think.','Book a consultation to discuss your smile goals.','tooth','tooth')}
<section class="band"><div class="wrap">${sHead('What our patients say','Reviews','')}${gBadge()}<div class="grid g3">${reviewSlots(3)}</div></div></section>`};
P.reviews=()=>`${pageHero('<span>Reviews</span>','Patient Reviews','Honest words from the people we care for.','rv_hero')}
<section class="band"><div class="wrap">
 ${gBadge()}
 <div class="grid g3">${reviewSlots(6)}</div>
 <div class="banner rv-in" style="margin-top:30px">${ic.shield}<span>We only publish genuine reviews from our Google Business Profile. Once the profile is connected, verified rating, review count and recent reviews appear here automatically.</span></div>
</div></section>
<section class="band cream"><div class="wrap split">
 <div class="rv-in"><div class="eyebrow">Share your experience</div><h2>How to Leave a Review</h2><p class="lead" style="margin-top:14px">Your feedback helps others find gentle, trustworthy care.</p></div>
 <div class="steps" style="grid-template-columns:minmax(0,1fr)">${[['Open our Google profile','Use the button below or search "Aurelia Dental Studio" on Google Maps.'],['Choose a star rating','Tap the stars that reflect your visit.'],['Write a few words','Tell others what your experience was like, then post.']].map(([h,p])=>`<div class="rv-in"><h4>${h}</h4><p>${p}</p></div>`).join('')}<a class="btn" href="${CLINIC.reviewsUrl}" target="_blank" rel="noopener">Write a Google review ${ic.arrow}</a></div>
</div></section>${ctaBand()}`;

/* booking */
let BK={step:1,treat:null,doc:null,date:null,time:null,m:null};
const SLOTS=[['Morning','9:00 AM – 12:00 PM'],['Afternoon','12:00 – 3:00 PM'],['Evening','3:00 – 6:00 PM']];
P['book-appointment']=()=>`${pageHero('<span>Book Appointment</span>','Book Your Appointment',"It's quick, easy and convenient.",'book_hero')}
<section class="band"><div class="wrap" style="max-width:1080px"><div class="formcard rv-in" id="bk"></div></div></section>
<section class="cta band slim">${leaf('left:-40px;bottom:-30px;width:220px','sway')}<div class="wrap rel"><div><h2>Need Help?</h2><p style="margin:10px 0 0">Call us at <a data-tel style="color:var(--gold);font-weight:600">${CLINIC.phone}</a> — we're happy to book for you.</p></div><div class="artbox"><svg class="otooth" viewBox="0 0 48 52"><use href="#tooth"/></svg></div></div></section>`;
const bkRender=()=>{const el=document.getElementById('bk');if(!el)return;const s=BK.step;
 const steps=['Treatment','Dentist','Date','Time','Details'];
 let h=s===6?'':`<div class="stepper">${steps.map((n,i)=>`<div class="${i+1<s?'done':i+1===s?'on':''}"><i>${i+1<s?'✓':i+1}</i>${n}</div>`).join('')}</div>`;if(s<6)
 h+=`<div class="banner">${ic.clock}<span><b>Appointment request.</b> Live availability is not connected yet, so you are choosing a <em>preferred</em> date and time. Our team will call or message to confirm — your appointment is not booked until we do.</span></div>`;
 if(s===1)h+=`<div class="split" style="gap:34px;align-items:start;grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div><h3 style="margin-bottom:16px">Select treatment</h3><div class="rlist">${T.filter(t=>FEATURED.includes(t.slug)||['dental-veneers','professional-cleaning','cosmetic-bonding'].includes(t.slug)).map(t=>`<button class="ropt ${BK.treat===t.slug?'on':''}" data-pick="treat" data-v="${t.slug}"><i></i>${t.name}</button>`).join('')}<button class="ropt ${BK.treat==='not-sure'?'on':''}" data-pick="treat" data-v="not-sure"><i></i>Not sure — general consultation</button></div><div class="field" style="margin-top:16px"><label for="tsel">Other treatments</label><select id="tsel"><option value="">Select…</option>${T.map(t=>`<option value="${t.slug}" ${BK.treat===t.slug?'selected':''}>${t.name}</option>`).join('')}</select></div></div><div class="photo" style="aspect-ratio:4/3.4"><img src="${I.td_doc}" alt="Aurelia treatment room"></div></div>`;
 if(s===2)h+=`<h3 style="margin-bottom:18px">Choose your dentist</h3><div class="opts">${DOCS.map((d,i)=>`<button class="opt ${BK.doc===d.name?'on':''}" data-pick="doc" data-v="${d.name}"><img src="${I[d.img]}" alt="" style="aspect-ratio:1;border-radius:50%;width:90px;margin:0 auto 10px">${d.name}<small>${d.sp}</small></button>`).join('')}<button class="opt ${BK.doc==='No preference'?'on':''}" data-pick="doc" data-v="No preference"><div style="height:100px;display:grid;place-items:center;color:var(--gold)">${ic.user.replace('ico"','ico" style="width:44px;height:44px"')}</div>No preference<small>First available dentist</small></button></div>`;
 if(s===3){const now=new Date();now.setHours(0,0,0,0);const m=BK.m||new Date(now.getFullYear(),now.getMonth(),1);BK.m=m;const first=(m.getDay()+6)%7,days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();const max=new Date(now);max.setDate(max.getDate()+90);
  let cells='';for(let i=0;i<first;i++)cells+='<i></i>';for(let d=1;d<=days;d++){const dt=new Date(m.getFullYear(),m.getMonth(),d);const iso=dt.toISOString?`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`:'';const dis=dt<=now||dt.getDay()===0||dt>max;cells+=`<button data-date="${iso}" ${dis?'disabled':''} class="${BK.date===iso?'on':''} ${+dt===+now?'today':''}">${d}</button>`}
  const canPrev=m>new Date(now.getFullYear(),now.getMonth(),1);
  h+=`<div class="split" style="gap:30px;align-items:start"><div class="cal"><h3 style="margin-bottom:14px">Select a preferred date</h3><div class="calh"><button data-mon="-1" ${canPrev?'':'disabled'} aria-label="Previous month">‹</button><b>${m.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button data-mon="1" aria-label="Next month">›</button></div><div class="calg">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span>${d}</span>`).join('')}${cells}</div></div><div class="box" style="background:var(--ivory)"><h3 style="font-size:22px">Good to know</h3><ul><li>Requests can be made up to 90 days ahead.</li><li>The studio is closed on Sundays.</li><li>For urgent pain, please call ${esc(CLINIC.phone)}.</li></ul></div></div>`}
 if(s===4)h+=`<h3 style="margin-bottom:6px">Preferred time of day</h3><p class="muted" style="margin-bottom:18px">For ${fmtDate(BK.date)}. We'll offer the closest available slot when we confirm.</p><div class="slots">${SLOTS.map(([n,r])=>`<button class="opt ${BK.time===n?'on':''}" data-pick="time" data-v="${n}">${n}<small>${r}</small></button>`).join('')}</div>`;
 if(s===5){const f=BK.f||{};h+=`<h3 style="margin-bottom:18px">Your details</h3><form id="bkf" novalidate><div class="grid g2" style="gap:0 18px"><div class="field"><label for="fn">Full name *</label><input id="fn" name="name" autocomplete="name" value="${esc(f.name)}"><span class="err"></span></div><div class="field"><label for="fp">Phone number *</label><input id="fp" name="phone" type="tel" autocomplete="tel" value="${esc(f.phone)}" placeholder="+91"><span class="err"></span></div></div><div class="field"><label for="fe">Email address *</label><input id="fe" name="email" type="email" autocomplete="email" value="${esc(f.email)}"><span class="err"></span></div><div class="field"><label for="fm">Additional message</label><textarea id="fm" name="msg">${esc(f.msg)}</textarea></div><label style="display:flex;gap:10px;font-size:14px;color:var(--muted);align-items:flex-start"><input type="checkbox" id="fc" style="width:18px;height:18px;margin-top:3px"> I agree to be contacted about this request and to the <a href="#privacy" style="text-decoration:underline">privacy policy</a>.</label><span class="err" id="fcerr" style="font-size:12.5px;color:#a3402c"></span></form>`}
 if(s===6){const r=BK.done;h+=`<div class="center"><div class="okmark">${ic.check}</div><h2>Request Received</h2><p class="lead" style="margin:12px auto 26px">Thank you, ${esc(r.name.split(' ')[0])}. Your request is <b>pending clinic confirmation</b>. We will contact you on ${esc(r.phone)} to confirm a time.</p></div><div class="summary" style="max-width:520px;margin:0 auto">${[['Reference',r.id],['Treatment',r.treatName],['Dentist',r.doc],['Preferred date',fmtDate(r.date)],['Preferred time',r.time],['Status','<span class="st pending">Pending confirmation</span>']].map(([a,b])=>`<div><span>${a}</span><b>${a==='Status'?b:esc(b)}</b></div>`).join('')}</div><p class="note center" style="margin-top:18px">In this preview, requests are kept in your browser only. Connecting the Supabase backend sends them to the clinic and triggers email notifications.</p><div class="center" style="margin-top:24px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#home">Back to home</a><button class="btn ghost" id="bkagain">Make another request</button></div>`}
 if(s<6){const ok=[0,BK.treat,BK.doc,BK.date,BK.time,1][s];h+=`<div class="navrow"><button class="btn ghost" id="bkback" ${s===1?'style="visibility:hidden"':''}>Back</button><button class="btn" id="bknext" ${ok?'':'disabled style="opacity:.45;cursor:not-allowed"'}>${s===5?'Send request':'Next step'} ${ic.arrow}</button></div>`}
 el.innerHTML=h;
};
const bkSubmit=btn=>{const f=document.getElementById('bkf');const v={name:f.name.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim(),msg:f.msg.value.trim()};BK.f=v;let ok=true;
 const set=(id,m)=>{const fl=document.getElementById(id).closest('.field');fl.classList.toggle('bad',!!m);fl.querySelector('.err').textContent=m||'';if(m)ok=false};
 set('fn',v.name.length<2?'Please enter your full name.':'');set('fp',!/^\+?[\d\s-]{8,15}$/.test(v.phone)?'Please enter a valid phone number.':'');set('fe',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)?'Please enter a valid email address.':'');
 const c=document.getElementById('fc').checked;document.getElementById('fcerr').textContent=c?'':'Please confirm you agree to be contacted.';if(!c)ok=false;if(!ok)return;
 const all=store.get('aurelia_appts');const digits=v.phone.replace(/\D/g,'');
 if(all.some(a=>a.phone.replace(/\D/g,'')===digits&&a.date===BK.date&&a.status!=='rejected')){toast('You already have a request for this date. We will be in touch soon.');return}
 btn.disabled=true;btn.innerHTML='<span class="spin"></span> Sending…';
 setTimeout(()=>{const t=tBy(BK.treat);const r={id:'AUR-'+Date.now().toString(36).toUpperCase().slice(-6),...v,treat:BK.treat,treatName:t?t.name:'Consultation',doc:BK.doc,date:BK.date,time:BK.time,status:'pending',created:new Date().toISOString()};
  if(!store.set('aurelia_appts',[r,...all])){btn.disabled=false;btn.innerHTML='Send request';toast('Something went wrong saving your request. Please call us instead.');return}
  BK.done=r;BK.step=6;bkRender();window.scrollTo({top:document.getElementById('bk').offsetTop-120})},900);
};

/* blog */
let BL={cat:'All',q:'',page:1};
P.blog=()=>{const f=POSTS[0];return `${pageHero('<span>Blog</span>','Dental Care Insights','Expert tips, latest treatments and oral health advice.','blog_hero')}
<section class="band"><div class="wrap">
 <a class="feature rv-in" href="#blog-${f.slug}"><div class="im"><img src="${I[f.img]}" alt="${esc(f.title)}"></div><div class="bd"><span class="pill" style="width:max-content">Featured · ${f.cat}</span><h2>${f.title}</h2><p class="muted">${f.ex}</p><div class="muted" style="font-size:13px">${fmtDate(f.date)} · ${f.min} min read</div><span class="link">Read article ${ic.arrow}</span></div></a>
 <div class="filters">${BLOGCATS.map(c=>`<button class="chip ${BL.cat===c?'on':''}" data-bc="${esc(c)}">${c}</button>`).join('')}<label class="search"><svg class="ico" viewBox="0 0 24 24" style="width:18px"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="bq" placeholder="Search articles…" value="${esc(BL.q)}" aria-label="Search articles"></label></div>
 <div id="blist"></div>
</div></section>
<section class="cta band ctaslim"><div class="wrap rel"><div><h2>Have a Dental Question?</h2><p style="margin:8px 0 0">Our team is happy to help — ask us anything.</p></div><a class="btn gold" href="#contact">Ask an expert ${ic.arrow}</a></div></section>`};
const blRender=()=>{const el=document.getElementById('blist');if(!el)return;const q=BL.q.toLowerCase();const list=POSTS.filter(p=>(BL.cat==='All'||p.cat===BL.cat)&&(!q||(p.title+p.ex+p.cat).toLowerCase().includes(q)));
 if(!list.length){if(slIO)slIO.disconnect();el.innerHTML=`<div class="box center"><h3>No articles found</h3><p class="muted">Try a different search or category.</p></div>`;return}
 scrollLoad(el,list,blogCard,4,'grid g2 bgrid')};
const postPage=s=>{const p=POSTS.find(x=>x.slug===s);if(!p)return P.notfound();const rel=POSTS.filter(x=>x.slug!==s).slice(0,3);const id=i=>'sec-'+i;
 return `<section class="band" style="padding-bottom:30px"><div class="wrap"><div class="crumbs rv-in"><a href="#home">Home</a><span>/</span><a href="#blog">Blog</a><span>/</span>${esc(p.title)}</div><div class="rv-in" style="max-width:860px"><span class="pill">${esc(p.cat)}</span><h1 style="margin:16px 0">${esc(p.title)}</h1><div class="muted" style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px"><span>By the Aurelia clinical team</span><span>${fmtDate(p.date)}</span><span>${p.min} min read</span></div></div><div class="photo rv-in" style="aspect-ratio:21/9;margin-top:30px"><img src="${I[p.img]}" alt="${esc(p.title)}"></div></div></section>
<section class="band" style="padding-top:20px"><div class="wrap article"><aside class="toc"><b>In this article</b>${p.body.map(([h],i)=>`<a href="#${id(i)}" data-toc="${id(i)}">${h}</a>`).join('')}<div style="margin-top:24px"><b>Share</b><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="mbtn" id="copylink">Copy link</button><a class="mbtn" href="https://wa.me/?text=${encodeURIComponent(p.title)}" target="_blank" rel="noopener">WhatsApp</a></div></div></aside>
<article class="prose"><p class="lead">${p.ex}</p>${p.body.map(([h,t],i)=>`<h2 id="${id(i)}">${h}</h2><p>${t}</p>`).join('')}<p class="note">This article is general information and not a substitute for a personal dental examination.</p>
<div class="box" style="margin-top:36px"><h3>Related treatments</h3><div style="display:flex;gap:10px;flex-wrap:wrap">${p.rel.map(r=>`<a class="chip" style="display:inline-flex;align-items:center" href="#treatment-${r}">${tBy(r).name}</a>`).join('')}</div></div></article></div></section>
<section class="band cream"><div class="wrap"><div class="cathead"><h2>Related Articles</h2><a class="link" href="#blog">All articles ${ic.arrow}</a></div><div class="grid g3">${rel.map(blogCard).join('')}</div></div></section>${ctaBand()}`};

P.contact=()=>`${pageHero('<span>Contact</span>','Get in Touch',"We'd love to hear from you.",'contact_hero')}
<section class="band"><div class="wrap split" style="align-items:start">
 <div class="rv-in"><h2 style="margin-bottom:26px">Our Clinic</h2><div class="cinfo">${[['phone','Call us',`<a data-tel>${CLINIC.phone}</a>`],['chat','WhatsApp',`<a data-wa>Message us on WhatsApp</a>`],['mail','Email us',`<a data-mail>${CLINIC.email}</a>`],['pin','Visit us',`<p>${CLINIC.address}</p>`],['clock','Opening hours',`<p>${CLINIC.hours}</p>`]].map(([i,b,v])=>`<div><i>${ic[i]}</i><div><b>${b}</b>${v}</div></div>`).join('')}</div>
  <div class="box" style="margin-top:30px;background:var(--forest);color:var(--ivory);border:0;display:flex;gap:18px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 48 52" style="width:46px;color:var(--gold);flex:none"><use href="#tooth"/></svg><div style="flex:1;min-width:180px"><h3 style="color:var(--ivory);font-size:24px">Emergency dental care</h3><p style="margin:4px 0 0;color:#cdd7cb;font-size:14px">For urgent dental issues, call us right away.</p></div><a class="btn gold" data-tel>Call now</a></div></div>
 <div class="formcard rv-in"><h3 style="margin-bottom:6px">Send us a message</h3><p class="muted" style="margin-bottom:20px">We usually reply within one working day.</p><form id="cf" novalidate>
  <div class="field"><label for="cn">Name *</label><input id="cn" name="name" autocomplete="name"><span class="err"></span></div>
  <div class="grid g2" style="gap:0 16px"><div class="field"><label for="cp">Phone *</label><input id="cp" name="phone" type="tel" autocomplete="tel"><span class="err"></span></div><div class="field"><label for="ce">Email *</label><input id="ce" name="email" type="email" autocomplete="email"><span class="err"></span></div></div>
  <div class="field"><label for="ct">Treatment interest</label><select id="ct" name="treat"><option value="">General enquiry</option>${T.map(t=>`<option>${t.name}</option>`).join('')}</select></div>
  <div class="field"><label for="cm">Message *</label><textarea id="cm" name="msg"></textarea><span class="err"></span></div>
  <button class="btn" style="width:100%">Send message ${ic.arrow}</button><div id="cfok"></div></form></div>
</div></section>
<section class="fullmap"><img src="${I.map}" alt="Map showing the clinic location"><div class="card"><b style="font-family:var(--serif);font-size:22px">Aurelia Dental Studio</b><p class="muted" style="margin:4px 0 12px">${CLINIC.address}</p><a class="btn" href="${CLINIC.mapsUrl}" target="_blank" rel="noopener" style="min-height:42px">Get directions ${ic.arrow}</a></div></section>
<section class="band"><div class="wrap"><div class="exp rv-in"><figure><img src="${I.contact_hero}" alt="Reception" loading="lazy"><figcaption>Reception</figcaption></figure><figure><img src="${I.why}" alt="Treatment room" loading="lazy"><figcaption>Treatment room</figcaption></figure><figure><img src="${I.x_equipment}" alt="Digital scanner" loading="lazy"><figcaption>Equipment</figcaption></figure><figure><img src="${I.care}" alt="Clinic lounge" loading="lazy"><figcaption>Lounge</figcaption></figure><figure><img src="${I.building}" alt="Clinic building" loading="lazy"><figcaption>Our building</figcaption></figure></div></div></section>`;

let ADM='overview';
P.admin=()=>`<div class="adm"><aside><div class="logo" style="margin-bottom:22px"><svg><use href="#tooth"/></svg><span><b style="color:var(--ivory);font-size:20px">AURELIA</b><small style="color:#9fae9f">ADMIN</small></span></div>${[['overview','Dashboard'],['appts','Appointment requests'],['enq','Enquiries & messages'],['content','Treatments, dentists & blog']].map(([k,n])=>`<button data-adm="${k}" class="${ADM===k?'on':''}">${n}</button>`).join('')}</aside><main id="admmain"></main></div>`;
const admRender=()=>{const el=document.getElementById('admmain');if(!el)return;const A=store.get('aurelia_appts'),E=store.get('aurelia_enq');
 const note=`<div class="banner">${ic.shield}<span><b>Preview admin.</b> This shows requests saved in this browser. In production this area sits behind Supabase authentication with role-based access, and reads live database records.</span></div>`;
 let h=note;
 if(ADM==='overview')h+=`<h2 style="margin-bottom:20px">Dashboard</h2><div class="kpis"><div><b>${A.length}</b><span>Appointment requests</span></div><div><b>${A.filter(a=>a.status==='pending').length}</b><span>Pending confirmation</span></div><div><b>${A.filter(a=>a.status==='approved').length}</b><span>Confirmed</span></div><div><b>${E.length}</b><span>Enquiries</span></div></div>${A.length?'':'<div class="box center"><h3>No requests yet</h3><p class="muted">Submit a request from the booking page to see it here.</p><a class="btn" href="#book-appointment">Open booking</a></div>'}`;
 if(ADM==='appts')h+=`<h2 style="margin-bottom:20px">Appointment requests</h2>${A.length?`<table class="stack"><thead><tr><th>Ref</th><th>Patient</th><th>Treatment</th><th>Preferred</th><th>Status</th><th>Action</th></tr></thead><tbody>${A.map(a=>`<tr><td data-l="Ref">${esc(a.id)}</td><td data-l="Patient">${esc(a.name)}<br><span class="muted">${esc(a.phone)}</span></td><td data-l="Treatment">${esc(a.treatName)}<br><span class="muted">${esc(a.doc)}</span></td><td data-l="Preferred">${fmtDate(a.date)}<br><span class="muted">${esc(a.time)}</span></td><td data-l="Status"><span class="st ${esc(a.status)}">${esc(a.status)}</span></td><td data-l="Action"><button class="mbtn" data-st="approved" data-id="${esc(a.id)}">Approve</button><button class="mbtn" data-st="rejected" data-id="${esc(a.id)}">Reject</button></td></tr>`).join('')}</tbody></table>`:'<div class="box center"><p class="muted" style="margin:0">No appointment requests yet.</p></div>'}`;
 if(ADM==='enq')h+=`<h2 style="margin-bottom:20px">Enquiries &amp; messages</h2>${E.length?`<table class="stack"><thead><tr><th>Date</th><th>Name</th><th>Interest</th><th>Message</th></tr></thead><tbody>${E.map(e=>`<tr><td data-l="Date">${fmtDate(e.created)}</td><td data-l="Name">${esc(e.name)}<br><span class="muted">${esc(e.phone)} · ${esc(e.email)}</span></td><td data-l="Interest">${esc(e.treat||'General')}</td><td data-l="Message">${esc(e.msg)}</td></tr>`).join('')}</tbody></table>`:'<div class="box center"><p class="muted" style="margin:0">No enquiries yet.</p></div>'}`;
 if(ADM==='content')h+=`<h2 style="margin-bottom:20px">Content</h2><div class="kpis"><div><b>${T.length}</b><span>Treatments</span></div><div><b>${DOCS.length}</b><span>Dentist profiles</span></div><div><b>${POSTS.length}</b><span>Blog articles</span></div><div><b>${CATS.length}</b><span>Categories</span></div></div><p class="muted">Creating, editing and publishing treatments, dentists, gallery cases and blog posts — with image uploads to Supabase Storage — is enabled once the backend is connected.</p>`;
 el.innerHTML=h};

const legal=(t)=>`<section class="band"><div class="wrap" style="max-width:820px"><div class="crumbs"><a href="#home">Home</a><span>/</span>${t}</div><h1>${t}</h1><div class="banner" style="margin-top:24px">${ic.shield}<span>Placeholder. The clinic's legally reviewed ${t.toLowerCase()} will be published here before launch.</span></div><div class="prose"><h2>Summary</h2><p>Aurelia Dental Studio respects your privacy and only uses the details you share to respond to your enquiries and appointment requests.</p></div></div></section>`;
P.privacy=()=>legal('Privacy Policy');P.terms=()=>legal('Terms and Conditions');
P.notfound=()=>`<section class="band center"><div class="wrap"><h1>Page not found</h1><p class="lead" style="margin:16px auto 26px">The page you are looking for has moved or does not exist.</p><a class="btn" href="#home">Back to home</a></div></section>`;

/* ============ NAV & ROUTER ============ */
const NAV=[['home','Home'],['about','About Us'],['treatments','Treatments'],['smile-gallery','Smile Gallery'],['reviews','Reviews'],['blog','Blog'],['contact','Contact']];
const TITLES={home:'Aurelia Dental Studio | Premium Dental Care',about:'About Us | Aurelia Dental Studio',treatments:'Dental Treatments | Aurelia Dental Studio','smile-gallery':'Smile Gallery | Aurelia Dental Studio',reviews:'Patient Reviews | Aurelia Dental Studio','book-appointment':'Book an Appointment | Aurelia Dental Studio',blog:'Dental Care Blog | Aurelia Dental Studio',contact:'Contact Us | Aurelia Dental Studio',admin:'Admin | Aurelia Dental Studio'};
const mega=`<div class="mega">${CATS.map(c=>`<div><h4>${c.name.replace(' Dentistry','')}</h4>${T.filter(t=>t.cat===c.id).map(t=>`<a href="#treatment-${t.slug}">${t.name}</a>`).join('')}</div>`).join('')}<a class="feat" href="#treatments"><img src="${I.smile}" alt=""><span>View all treatments →</span></a></div>`;
document.getElementById('menu').innerHTML=NAV.map(([k,n])=>`<li><a href="#${k}" data-nav="${k}">${n}</a>${k==='treatments'?mega:''}</li>`).join('');
document.getElementById('dnav').innerHTML=NAV.map(([k,n])=>`<a href="#${k}" data-nav="${k}">${n}</a>`).join('');
document.getElementById('ftreat').innerHTML=FEATURED.map(s=>`<a href="#treatment-${s}">${tBy(s).name}</a>`).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

const wire=()=>{document.querySelectorAll('[data-k]').forEach(e=>e.textContent=CLINIC[e.dataset.k]);
 document.querySelectorAll('[data-tel]').forEach(a=>{a.href='tel:'+CLINIC.tel;a.title=CLINIC.phone});
 document.querySelectorAll('[data-wa]').forEach(a=>{a.href=`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(CLINIC.waMsg)}`;a.target='_blank';a.rel='noopener'});
 document.querySelectorAll('[data-mail]').forEach(a=>a.href='mailto:'+CLINIC.email)};

let io;
const CARDISH='.tcard,.bcard,.doc,.dcard,.photo,.ph,.exp,.gcase,.ba,.dport,.map,.formcard,.rv,.mini>a,figure,.feature,.opt,.gbadge,.banner,.stats,details';
const splitWords=root=>{root.querySelectorAll('h1:not([data-sw]),h2:not([data-sw])').forEach(h=>{h.dataset.sw=1;let n=0;
  const walk=node=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const f=document.createDocumentFragment();
     parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;i.style.setProperty('--w',n++);w.appendChild(i);f.appendChild(w)});c.replaceWith(f)}
    else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)})};walk(h)})};
const autoTag=root=>{
 // loose elements that are not inside any animated block become animated themselves
 root.querySelectorAll('h1,h2,h3,p,.eyebrow,.btn,.link,.crumbs,.filters,.search,.note,ul,ol,.box,.tiles>div,.feats>div,.trustbar>div,.locgrid>div,.cinfo>div,.steps>div,.kpis>div,table,.calh,.stepper,.navrow,.summary,.okmark').forEach(e=>{if(!e.closest('.rv-in')&&!e.closest('.drawer')&&!e.closest('header'))e.classList.add('rv-in')});
 // text blocks animate their children one after another
 root.querySelectorAll('.rv-in:not([data-k2])').forEach(e=>{e.dataset.k2=1;if(e.matches(CARDISH)||e.closest('.gcase,.tcard,.bcard'))return;const kids=[...e.children].filter(c=>!c.matches('svg.leaf,script'));
  if(kids.length>=2&&!e.matches('.grid,.mini,.exp,.tiles,.feats')){e.classList.add('rv-kids');kids.forEach((c,i)=>c.style.setProperty('--k',i))}})};
const reveal=()=>{
 const app=document.getElementById('app');document.querySelectorAll('footer .fgrid>div,footer .fbot').forEach(e=>e.classList.add('rv-in'));autoTag(app);autoTag(document.querySelector('footer'));splitWords(document.body);
 // give split layouts and photos their own entrance direction
 document.querySelectorAll('.split>.rv-in:first-child:not([data-rv])').forEach(e=>e.dataset.rv='left');
 document.querySelectorAll('.split>.rv-in:last-child:not([data-rv])').forEach(e=>e.dataset.rv='right');
 document.querySelectorAll('.photo.rv-in:not([data-rv]),.exp.rv-in:not([data-rv]),.ph.rv-in:not([data-rv]),.dport.rv-in:not([data-rv])').forEach(e=>e.dataset.rv='zoom');
 const els=document.querySelectorAll('.rv-in:not(.vis):not([data-obs])');
 if(!('IntersectionObserver' in window)||reduce){els.forEach(e=>e.classList.add('vis'));return}
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:0});
 els.forEach(e=>{const sib=[...e.parentElement.children].filter(x=>x.classList.contains('rv-in'));const k=sib.indexOf(e);e.style.transitionDelay=(sib.length>1?Math.min(k%6,5)*90:0)+'ms';e.dataset.obs=1;io.observe(e)})};
/* scroll-based image loading: images fetch as they approach the viewport, then fade in */
const enhance=(root=document.getElementById('app'))=>{const first=document.querySelector('#app .hero img,#app .phero img');
 root.querySelectorAll('img:not([data-lz])').forEach(img=>{img.dataset.lz=1;img.decoding='async';
  if(img===first){img.loading='eager';img.setAttribute('fetchpriority','high');return}
  img.loading='lazy';img.classList.add('lz');
  const done=()=>img.classList.add('ld');if(img.complete&&img.naturalWidth)done();else{img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true})}})};
/* scroll-based content loading: render a batch, then load more as the visitor nears the end */
let slIO=null;
const scrollLoad=(el,items,render,batch,cls)=>{if(slIO){slIO.disconnect();slIO=null}
 el.innerHTML=`<div class="${cls}"></div>`;const g=el.firstElementChild;let n=0;
 const s=document.createElement('div');s.className='sload';s.setAttribute('aria-live','polite');s.innerHTML='<span class="dots"><i></i><i></i><i></i></span><span class="txt">Loading more</span>';
 const more=()=>{const chunk=items.slice(n,n+batch);n+=chunk.length;g.insertAdjacentHTML('beforeend',chunk.map(render).join(''));wire();relink();enhance(g);reveal();
  if(n>=items.length){s.remove();if(slIO){slIO.disconnect();slIO=null}}else{s.querySelector('.txt').textContent=`Showing ${n} of ${items.length} — scroll for more`}};
 el.appendChild(s);more();if(n>=items.length)return;
 if('IntersectionObserver' in window){slIO=new IntersectionObserver(es=>{if(!es[0].isIntersecting||s.dataset.busy)return;s.dataset.busy=1;s.classList.add('on');s.querySelector('.txt').textContent='Loading more';
   setTimeout(()=>{more();delete s.dataset.busy;s.classList.remove('on');if(slIO){slIO.unobserve(s);slIO.observe(s)}},reduce?0:420)},{rootMargin:'0px 0px 160px 0px'});slIO.observe(s)}
 else{s.innerHTML='<button class="btn ghost">Show more</button>';s.onclick=more}};

const toPath=h=>{if(h==='home')return '';const m=[['treatment-','treatments/'],['blog-','blog/'],['dentist-','dentists/']].find(([p])=>h.startsWith(p));if(m)return m[1]+h.slice(m[0].length)+'/';const map={privacy:'privacy-policy',terms:'terms'};if(['about','treatments','smile-gallery','reviews','book-appointment','blog','contact','admin','privacy','terms'].includes(h))return (map[h]||h)+'/';return null};
relink=()=>{if(!STATIC)return;document.querySelectorAll('a[href^="#"]').forEach(a=>{const p=toPath(a.getAttribute('href').slice(1));if(p!==null)a.setAttribute('href',BASE+p)})};
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
window.__ROUTES=()=>['home','about','treatments','smile-gallery','reviews','book-appointment','blog','contact','privacy','terms','admin',...T.map(t=>'treatment-'+t.slug),...POSTS.map(p=>'blog-'+p.slug),...DOCS.map(d=>'dentist-'+d.slug)];
const route=()=>{let h=window.ROUTE||(location.hash||'#home').slice(1);if(h.startsWith('cat-'))return;const app=document.getElementById('app');let key=h,html;
 if(h.startsWith('treatment-')){html=treatmentPage(h.slice(10));key='treatments';const t=tBy(h.slice(10));document.title=t?`${t.name} | Aurelia Dental Studio`:'Aurelia Dental Studio'}
 else if(h.startsWith('dentist-')){html=dentistPage(h.slice(8));key='about';const d=dBy(h.slice(8));document.title=d?`${d.name} — ${d.role} | Aurelia Dental Studio`:'Aurelia Dental Studio'}
 else if(h.startsWith('blog-')){html=postPage(h.slice(5));key='blog';const p=POSTS.find(x=>x.slug===h.slice(5));document.title=p?`${p.title} | Aurelia Dental Studio`:'Aurelia'}
 else{html=(P[h]||P.notfound)();document.title=TITLES[h]||'Aurelia Dental Studio'}
 document.body.className='p-'+(P[h]?h:key);
 app.style.animation='none';app.offsetHeight;app.style.animation='';
 app.innerHTML=html;
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===key));
 document.getElementById('drawer').classList.remove('open');
 if(!STATIC)window.scrollTo({top:0,behavior:'instant'});
 wire();relink();enhance();reveal();requestAnimationFrame(parallax);
 if(h==='book-appointment'){if(ss.get('bkTreat')){BK.pre=ss.get('bkTreat');ss.del('bkTreat')}if(ss.get('bkDoc')){BK.preDoc=ss.get('bkDoc');ss.del('bkDoc')}if(BK.step===6)BK={step:1,treat:BK.pre||null,doc:null,date:null,time:null,m:null};if(BK.pre){BK.treat=BK.pre;BK.pre=null}if(BK.preDoc){BK.doc=BK.preDoc;BK.preDoc=null}bkRender()}
 if(h==='blog')blRender();if(h==='treatments')tgRender();if(h==='smile-gallery')galRender();if(h==='admin')admRender();
 document.querySelector('.wa-float').style.display=h==='admin'?'none':'';
};
if(!STATIC)window.addEventListener('hashchange',route);

const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),3200)};

/* events */
document.addEventListener('input',e=>{const r=e.target;
 if(r.matches('.ba input')){r.parentElement.style.setProperty('--p',r.value+'%')}
 if(r.id==='bq'){BL.q=r.value;BL.page=1;blRender()}
});
document.addEventListener('change',e=>{if(e.target.id==='tsel'&&e.target.value){BK.treat=e.target.value;bkRender()}});
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.treat){BK.pre=d.treat;ss.set('bkTreat',d.treat)}
 if(d.doc){BK.preDoc=d.doc;ss.set('bkDoc',d.doc)}
 if(d.tf){TF=d.tf;document.querySelectorAll('[data-tf]').forEach(b=>b.classList.toggle('on',b===t));tgRender()}
 if(d.pick){BK[d.pick]=d.v;bkRender()}
 if(d.date){BK.date=d.date;bkRender()}
 if(d.mon){const m=BK.m;BK.m=new Date(m.getFullYear(),m.getMonth()+ +d.mon,1);bkRender()}
 if(t.id==='bknext'){if(BK.step===5)bkSubmit(t);else{BK.step++;bkRender()}}
 if(t.id==='bkback'){BK.step--;bkRender()}
 if(t.id==='bkagain'){BK={step:1};bkRender()}
 if(d.bc){BL.cat=d.bc;BL.page=1;document.querySelectorAll('[data-bc]').forEach(b=>b.classList.toggle('on',b.dataset.bc===d.bc));blRender()}
 if(d.pg){BL.page=+d.pg;blRender();document.getElementById('blist').scrollIntoView({behavior:'smooth'})}
 if(d.gf){GF=d.gf;document.querySelectorAll('[data-gf]').forEach(b=>b.classList.toggle('on',b===t));galRender()}
 if(d.lb){document.getElementById('lbc').innerHTML=baSlider(d.lb,d.img).replace('aspect-ratio:16/10','')+`<div class="bacap"><b>${esc(d.lb)}</b><span class="pill">Demo case</span></div>`;document.getElementById('lb').classList.add('open')}
 if(t.id==='lbx')document.getElementById('lb').classList.remove('open');
 if(d.jump){e.preventDefault();document.getElementById('cat-'+d.jump).scrollIntoView({behavior:'smooth'});document.querySelectorAll('[data-jump]').forEach(b=>b.classList.toggle('on',b===t))}
 if(d.toc){e.preventDefault();document.getElementById(d.toc).scrollIntoView({behavior:'smooth'})}
 if(t.id==='copylink'){navigator.clipboard?.writeText(location.href).then(()=>toast('Link copied'),()=>toast('Copy the link from your address bar'))}
 if(d.adm){ADM=d.adm;document.querySelectorAll('[data-adm]').forEach(b=>b.classList.toggle('on',b===t));admRender()}
 if(d.st){const A=store.get('aurelia_appts');const a=A.find(x=>x.id===d.id);if(a){a.status=d.st;store.set('aurelia_appts',A);admRender();toast('Request '+d.st)}}
 if(t.id==='burger'){document.getElementById('drawer').classList.add('open')}
 if(t.id==='xdrawer'){document.getElementById('drawer').classList.remove('open')}
 if(t.matches('[data-tel],[data-mail]')){toast((t.dataset.mail!==undefined?CLINIC.email:CLINIC.phone)+' — opening your app')}
});
document.getElementById('lb').addEventListener('click',e=>{if(e.target.id==='lb')e.currentTarget.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('lb').classList.remove('open');document.getElementById('drawer').classList.remove('open')}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='nl'){toast('Thank you — newsletter sign-up will be active once email is connected.');f.reset()}
 if(f.id==='cf'){const v={name:f.name.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim(),treat:f.treat.value,msg:f.msg.value.trim()};let ok=true;
  const set=(n,m)=>{const fl=f[n].closest('.field');fl.classList.toggle('bad',!!m);fl.querySelector('.err').textContent=m||'';if(m)ok=false};
  set('name',v.name.length<2?'Please enter your name.':'');set('phone',!/^\+?[\d\s-]{8,15}$/.test(v.phone)?'Please enter a valid phone number.':'');set('email',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)?'Please enter a valid email.':'');set('msg',v.msg.length<5?'Please add a short message.':'');
  if(!ok)return;const E=store.get('aurelia_enq');store.set('aurelia_enq',[{...v,created:new Date().toISOString()},...E]);f.reset();
  document.getElementById('cfok').innerHTML=`<div class="banner" style="margin:16px 0 0">${ic.check}<span>Thank you — your message has been saved in this preview. Once the backend is connected it will go straight to the clinic team.</span></div>`}
});
/* sticky header + parallax */
const hdr=document.getElementById('top');let tick=false;
window.addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{hdr.classList.toggle('solid',scrollY>30);parallax();const pr=document.getElementById('prog');if(pr){const m=document.documentElement.scrollHeight-innerHeight;pr.style.transform=`scaleX(${m>0?scrollY/m:0})`}const p=document.getElementById('parallax');if(p&&!reduce)p.style.transform=`translateY(${Math.min(scrollY*.12,80)}px)`;tick=false})},{passive:true});
route();
}