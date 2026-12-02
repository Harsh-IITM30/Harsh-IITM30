# Aurelia Dental Studio — website

A multi-page static website (HTML, CSS, JS, images). There's no build step and no server code, so it runs on any web host.

## Upload

Upload **the contents of this folder** (not the folder itself) to your site's root:

- **Netlify:** go to app.netlify.com/drop and drag this folder onto the page.
- **Vercel:** run `vercel` inside this folder, or import it as a static project.
- **cPanel / Hostinger / GoDaddy:** upload everything into `public_html/`. The included `.htaccess` sets up the 404 page and browser caching.
- **GitHub Pages:** push the files to a repository and turn on Pages.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/about/` | About Us |
| `/treatments/` | All treatments (filterable) |
| `/treatments/<treatment>/` | 18 treatment pages, e.g. `/treatments/dental-implants/` |
| `/dentists/<name>/` | Dentist profiles: `neha-sharma`, `arjun-mehta`, `rohan-nair` |
| `/smile-gallery/` | Before and after gallery |
| `/reviews/` | Patient reviews |
| `/book-appointment/` | Appointment request form |
| `/blog/` and `/blog/<article>/` | Blog listing and 7 articles |
| `/contact/` | Contact |
| `/privacy-policy/`, `/terms/` | Legal placeholders |
| `/admin/` | Demo admin (not indexed by search engines) |

## Customising for a clinic

1. **Clinic details:** in `assets/app.js`, find `const CLINIC={` and edit the phone, WhatsApp, email, address, hours, Google Maps and reviews links, and the rating, review count, years and patient figures. Leave a figure as `null` to hide it until it's verified.
2. **Dentists:** in the same file, edit `const DOCS=[` (names, qualifications, bios, languages, days). Portraits are in `img/doc1.jpg`–`doc3.jpg`.
3. **Images:** replace any file in `img/` or `ba/` with one of the same name. Before-and-after pairs are `ba/<case>-before.jpg` and `ba/<case>-after.jpg`.
4. **Domain:** canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` use `https://www.aureliadental.in`. Find and replace it with the real domain across all files.
5. **Treatments and blog:** the text lives in the `T=[` and `POSTS=[` arrays in `assets/app.js`. If you add or rename pages, also add the matching folders and `index.html` files, and update the sitemap.

## Before going live with a real clinic

- **Forms:** the appointment and contact forms only save in the visitor's own browser. Connect a backend (such as Supabase, Formspree or a mail service) so requests reach the clinic.
- **Before and after photos:** these are illustrative. A live clinic should show only consented patient photos.
- **Reviews:** connect the clinic's Google Business Profile. Never add written-up reviews.
- **Map:** replace the map picture with a Google Maps embed of the real address.
- **Legal pages:** add a legally reviewed privacy policy and terms.
