# Aurelia Dental Studio — website

A static multi-page website: 62 pages, each in its own folder with an `index.html`, plus a 404 page.
No build step is needed. Upload the files as they are.

## Folder structure

```
index.html                          Home
about/  team/  technology/  clinic-tour/  careers/
team/principal-dentist/  team/orthodontist/  team/cosmetic-dentist/
treatments/                         All treatments
treatments/dental-implants/ …       17 treatment pages
treatments/categories/cosmetic/ …   5 category pages
smile-gallery/  smile-gallery/case-1/ … case-6/
reviews/  blog/  blog/<article>/    7 articles
book-appointment/  contact/  smile-assessment/
new-patients/  fees/  emergency/  aftercare/  faqs/
privacy-policy/  terms-and-conditions/  cookie-policy/  accessibility/  sitemap/
admin/                              Prototype dashboard (not indexed by search engines)
404.html  sitemap.xml  robots.txt  _headers
assets/css/style.css
assets/js/app.js
assets/img/                         Photos, tooth video, favicon
assets/ba/                          Before/after images
```

## How to host

All links and file paths are relative, so the site works:
- at the root of any domain (`https://www.aureliadental.in/`)
- inside a subfolder (`https://example.com/aurelia/`, GitHub Pages project sites)
- opened straight from your computer: double-click `index.html`

The zip has `index.html` at its top level, so you can upload it as it is.

- **Cloudflare Pages:** Workers & Pages → Create → Pages → Upload assets → drop the zip
  (or the unzipped files). `_headers` and `404.html` are picked up automatically.
- **Netlify:** drag the unzipped folder onto app.netlify.com/drop.
- **Vercel:** run `vercel deploy` inside the unzipped folder.
- **GitHub Pages:** push the unzipped files to a repository and enable Pages.
- **cPanel / Hostinger / GoDaddy:** File Manager → `public_html` → Upload the zip → Extract.
  Make sure `index.html` ends up directly inside `public_html`, not in a subfolder.

## Before going live

1. **Domain:** canonical URLs, Open Graph tags and `sitemap.xml` use `https://www.aureliadental.in`.
   If your domain is different, find-and-replace that address across all files.
2. **Contact details:** phone, WhatsApp, email, address and hours are samples from the design.
   Change the defaults at the top of `assets/js/app.js` (`DEFAULT_CFG`), then find-and-replace the
   sample phone number and address in the HTML files.
3. **Dentist profiles and bios** are samples. Replace names, qualifications, biographies and photos
   with verified details.
4. **Forms (booking, enquiry, smile assessment, newsletter) have no server yet.** Submissions are
   saved only in the visitor's own browser and will not reach the clinic. Connect them to a
   backend (for example Supabase, Formspree or your email service) before launch, or rely on the
   phone and WhatsApp buttons until then.
5. **Admin** at `admin/` is a front-end preview only, with no real login. Remove the folder, or
   protect it, until a real backend with authentication is connected.
6. **Before/after images** are illustrative demos. Replace them with consented patient cases.
7. Use genuine Google reviews only, and add your Google Business Profile link and verified rating.
