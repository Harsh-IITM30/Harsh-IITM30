# Aurelia Dental Studio — Website

A cinematic, scroll-driven editorial luxury website for Aurelia Dental Studio: 79 pages, a multi-step booking flow, an enquiry form, a newsletter, a blog, a smile gallery, reviews, team profiles, and an admin dashboard backed by Supabase.

## Hosting the ZIP
`aurelia-website-hosting.zip` contains only the files a web host needs.
- **Netlify:** unzip it, then drag the folder onto app.netlify.com/drop.
- **Vercel / Cloudflare Pages / GitHub Pages:** upload the unzipped folder as a static site. No build step is needed.
- **cPanel / Apache:** upload the contents into `public_html`. The included `.htaccess` handles 404s, caching and compression.
Before going live, update `SITE_URL` in `_build/data.py`, rebuild, and re-zip. This makes canonical URLs and the sitemap use your domain.

## Scroll experience
Content reveals as you scroll: headings appear word by word, cards stagger in, and images move with gentle parallax. A gold progress line runs along the top, stats count up, and the homepage has a pinned horizontal "Aurelia Journey" section. All of this is in `assets/js/main.js` (scroll-driven layer) and the end of `style.css`. Visitors who choose reduced motion get a calm, static version.

## Preview it now
- **Quickest:** double-click `index.html`. Links work from the file system too.
- **Best:** run a local server from this folder so clean URLs behave like they will in production:
  `python -m http.server 8000` and then open http://localhost:8000

Forms, booking and the admin run in **demo mode** until you connect Supabase. In demo mode, submissions are saved in your browser only and are labelled as demo.

## Folder structure
```
index.html, about/, treatments/<slug>/, smile-gallery/<case>/, reviews/, team/<slug>/,
book-appointment/, blog/<slug>/, blog/post/ (CMS articles), contact/, privacy-policy/, terms/, 404.html
admin/                 Admin dashboard (noindex)
assets/css/style.css   Design system and all components
assets/js/config.js    ← put your Supabase URL + anon key here
assets/js/api.js       Data layer (Supabase REST, with a local demo fallback)
assets/js/main.js      Header, mega menu, reveals, sliders, filters, forms
assets/js/booking.js   Six-step appointment request
assets/js/cms.js       Loads published admin content (blog, reviews, gallery)
assets/img/            Your photos, optimised as WebP (1600px and 800px) plus a JPG fallback
_build/data.py         ← ALL content: clinic details, treatments, dentists, cases, reviews, blog
_build/build.py        Static page generator
supabase/schema.sql    Tables, indexes, Row Level Security, storage bucket
supabase/seed.sql      Base content (generated)
supabase/functions/notify-booking/   Email notifications (Resend)
sitemap.xml, robots.txt
```

## Editing content
1. Edit `_build/data.py`. Set the clinic address, phone, hours, coordinates, the real rating, dentist profiles and `SITE_URL`.
2. Run `python _build/build.py`. Every page, `sitemap.xml`, the structured data and `seed.sql` are regenerated.
3. When all sample content has been replaced with verified information, set `SAMPLE_MODE = False`. This removes the "sample" labels.

> **Before launch:** the dentist names and qualifications, the statistics (rating, patient count, years), the testimonials and the before/after cases are **sample placeholders**. Replace them with genuine, verified and consented material. The treatment information is general and should be reviewed and approved by your clinicians. The privacy policy and terms are templates for your legal advisor to review.

## Connecting the backend (Supabase)
1. Create a project at supabase.com. In the **SQL Editor**, run `supabase/schema.sql` and then `supabase/seed.sql`.
2. Create your first staff login under **Authentication → Users → Add user**. Then grant it admin access:
   `insert into public.profiles (id, full_name, role) select id, 'Clinic Admin', 'admin' from auth.users where email = 'you@clinic.com';`
3. Paste your Project URL and anon key into `assets/js/config.js`.
4. Optional email notifications: deploy `supabase/functions/notify-booking`. Set the secrets listed in that file, and add Database Webhooks on INSERT for `appointments` and `enquiries`.

### How the data is protected
- The public can **insert** appointment requests, enquiries and newsletter sign-ups, but can't read them back.
- Only signed-in staff (`profiles.role` = `staff` or `admin`) can read patient records. Only admins can delete records or change settings.
- Slot availability comes from `get_booked_slots()`, which returns times only, never patient details.
- A unique index blocks double-booking the same dentist, date and time. Bookings are stored as **pending** until staff confirm them. The site never tells a patient a booking is confirmed when it isn't.
- Gallery cases can't be published without `consent_confirmed`. Reviews only appear on the site when they are marked as verified.

## Deploying
Upload the whole folder to any static host (Netlify, Vercel, Cloudflare Pages, or cPanel). Configure it to serve `404.html` for missing pages. Clean URLs work out of the box because each page is a folder containing `index.html`.

## Notes on the stack
The brief preferred Next.js, Tailwind, GSAP and Framer Motion. This build is a dependency-free static site generated with Python. It provides the same routes, SEO, motion and Supabase backend, with fewer moving parts and very fast load times. All animations are written in CSS and plain JavaScript and respect `prefers-reduced-motion`. The design system in `style.css` and the content in `data.py` can be ported directly to a Next.js app later if you want one.
