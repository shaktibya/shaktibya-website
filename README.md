# Shaktibya Munikar — Personal Website

React + Vite + Tailwind CSS v4 + React Router + Framer Motion + Lucide.

## Setup

1. Install Node.js (current LTS).
2. In this project folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite displays.
4. `npm run build` builds production files; `npm run preview` previews the build.

## Profile photo
Replace `public/profile.jpg` with your photo. The supplied CV photo was extracted and placed there as an initial asset; change the file whenever desired.

## Configuration
Edit `src/config.js` to change profile/contact details, social URLs, services, categories and articles. Placeholder social links are marked `your-profile`.

## Contact form
The form intentionally does not claim success when unconfigured. To connect it, configure a compatible endpoint URL in `.env`:

`VITE_CONTACT_ENDPOINT=https://your-form-provider-endpoint`

The endpoint should accept JSON POST requests with name, email, service, and message. Use a provider with server-side validation, spam protection and privacy policies. A frontend endpoint alone is not a secure substitute for backend spam controls. If unconfigured, the form prompts users to contact you by email.

## Blog
Sample article data lives in `src/config.js`; these are illustrative, not claims about personal experience. The blog supports search, category filters, reading views, and related content. Article data is currently code-managed; edit/add/delete posts in that file.

## Routes
- `/` — Home
- `/blog` — Blog listing
- `/blog/:id` — article reading view within Blog

## Deployment
Deploy the `dist` output to static hosting that supports SPA route fallback to `index.html` (e.g. Netlify, Vercel, Cloudflare Pages). Set up the contact endpoint environment variable on the hosting service. Set a route fallback for `/blog/*`.
