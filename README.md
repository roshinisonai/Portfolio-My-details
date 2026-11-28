# Sonai Roshini Portfolio

A responsive, single-page portfolio built with React 18, Vite, modern JavaScript and plain CSS.

## Run locally

If creating a fresh copy from scratch:

```bash
npm create vite@latest sonai-roshini-portfolio -- --template react
cd sonai-roshini-portfolio
npm install
```

For this project, install its dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal (normally `http://localhost:5173`). Make a production build with `npm run build`; preview it using `npm run preview`.

## Contact form setup

The contact form uses EmailJS. Create a service and a template in EmailJS, with template variables `from_name`, `reply_to`, and `message`. Copy `.env.example` to `.env.local` and replace all three bracketed values:

```text
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

Restart Vite after editing environment variables. Add the same variables to your hosting provider's environment settings. The EmailJS public key is intended for browser use; configure allowed origins and spam protections in the EmailJS dashboard.

## Deploy

### Vercel

Import the repository in Vercel, keep the framework preset as Vite, set the build command to `npm run build` and output directory to `dist`, add the three EmailJS environment variables, and deploy.

### Netlify

Import the repository in Netlify, set build command to `npm run build` and publish directory to `dist`, add the EmailJS environment variables, and deploy. This is a single-page site without client-side routes, so no redirect rule is required.

### GitHub Pages

Install the Pages deploy helper with `npm install --save-dev gh-pages`. Set Vite's `base` in `vite.config.js` to `'/REPOSITORY_NAME/'` (use `'/'` for a user/organization site), then add these scripts to `package.json`:

```json
{
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Run `npm run deploy`, then enable GitHub Pages for the `gh-pages` branch in the repository settings. Configure the EmailJS environment variables for the build environment you use. GitHub Pages builds do not read repository Actions secrets unless a workflow explicitly passes them to Vite at build time.

## Customize

- **Contact and profile:** edit `src/data/profile.js`. Replace `[YOUR_EMAIL]`, `[YOUR_LINKEDIN_URL]`, `[YOUR_GITHUB_URL]` and `[OPTIONAL]` with your details. Update the resume path if needed.
- **Resume:** add your PDF as `public/resume.pdf`; the hero button downloads that path.
- **Photo:** add an image such as `public/profile-photo.jpg`, then set `photo: '/profile-photo.jpg'` in `src/data/profile.js`. The image is lazy-loaded and has generated alt text.
- **Education:** edit the `education` array in `src/components/Education.jsx` and replace all `[BRACKETED]` values.
- **Skills, projects, achievements and certificates:** edit their respective files in `src/data/`. Add project entries to `projects.js`; each project can have a title, subtitle, description, tech array, demo URL and GitHub URL. Project technology filters are generated from those tags.
- **Colors:** change the CSS custom properties in `src/styles/variables.css`. Light and dark values are grouped by theme; theme selection is saved in local storage and defaults to the OS preference.

## File tree

```text
.env.example
index.html
package.json
vite.config.js
public/
  favicon.svg
src/
  components/
    About.jsx / About.css
    Achievements.jsx / Achievements.css
    Certifications.jsx / Certifications.css
    Contact.jsx / Contact.css
    Education.jsx / Education.css
    Experience.jsx / Experience.css
    Footer.jsx / Footer.css
    Hero.jsx / Hero.css
    Navbar.jsx / Navbar.css
    ProjectCard.jsx / ProjectCard.css
    Projects.jsx / Projects.css
    SectionTitle.jsx / SectionTitle.css
    Skills.jsx / Skills.css
    ThemeToggle.jsx / ThemeToggle.css
  data/
    achievements.js
    certifications.js
    profile.js
    projects.js
    skills.js
  hooks/
    useReveal.js
    useScrollSpy.js
    useTheme.js
  styles/
    global.css
    variables.css
  App.jsx
  main.jsx
```
