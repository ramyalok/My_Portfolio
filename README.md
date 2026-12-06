# Ramya K – Portfolio (React + Vite + Tailwind)

## Run locally
    npm install
    npm run dev

## Personalise
- Content, links, projects: `src/data/portfolio.js` (empty URLs disable that button)
- Resume: put your PDF at `public/resume.pdf`
- Profile photo: put an image at `public/profile.jpg` (falls back to "RK" placeholder)
- Project screenshots: put images in `public/` and set `image: '/name.png'` in the data file
- Contact form: copy `.env.example` to `.env`, fill in your EmailJS service ID, template ID and public key
  (the EmailJS public key is designed to be used in the browser; never put a private key in frontend code).
  Template variables: from_name, reply_to, subject, message.

## Deploy
Vercel/Netlify: push to GitHub, import the repo, build command `npm run build`, output `dist`.
Add the three `VITE_EMAILJS_*` variables in the project's environment settings.
