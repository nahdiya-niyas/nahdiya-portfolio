# Nahdiya Niyas — Portfolio

Professional Cloud & DevOps engineering portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Running the Project

```bash
# Install dependencies (first time only)
npm install

# Start development server (live reload)
npm run dev
# → Open http://localhost:5173

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Personalising Your Portfolio

All content lives in structured data files — you won't need to touch component code for routine updates.

### 1. Update Personal Details

**File:** `src/data/profile.ts`

Replace every placeholder marked with `// ← Replace`:

```ts
email: 'your.email@example.com',       // ← your professional email
linkedin: 'https://linkedin.com/in/..', // ← your LinkedIn URL
cvUrl: '/cv/nahdiya-niyas-cv.pdf',      // ← after adding your CV file
```

---

### 2. Add Your Professional Photo

Place your photo at:
```
public/images/profile/profile-photo.jpg
```
Recommended: square crop, minimum 400×400px.

Place your cover/banner image at:
```
public/images/profile/cover-image.jpg
```
Recommended: 1200×400px landscape.

The About section will automatically display your photo once the file exists.

---

### 3. Add Your CV

Place your PDF at:
```
public/cv/nahdiya-niyas-cv.pdf
```
The "Download CV" button in the Hero section links here.

---

### 4. Replace Project Screenshots

Place screenshots at:
```
public/images/projects/nexus-screenshot.jpg
public/images/projects/studyflow-screenshot.jpg
public/images/projects/pennywise-screenshot.jpg
public/images/projects/serverless-screenshot.jpg
public/images/projects/aws-labs-screenshot.jpg
public/images/projects/foodsaver-screenshot.jpg
public/images/projects/petfeeder-screenshot.jpg
```

Then update `imagePlaceholder` for each project in `src/data/projects.ts`:
```ts
imagePlaceholder: '/images/projects/nexus-screenshot.jpg',
```

---

### 5. Add Certificates

Place certificate images in:
```
public/images/certs/
```

Then update `src/data/profile.ts` in the `certifications` array:
```ts
{
  id: 'codomax-internship',
  title: 'AWS & DevOps Virtual Internship',
  issuer: 'Codomax Digital Solutions',
  date: 'November 2026',
  verificationUrl: 'https://...', // add verification URL
  certificateImage: '/images/certs/codomax.jpg', // add your image
  type: 'internship',
},
```

---

### 6. Update GitHub Links Per Project

In `src/data/projects.ts`, update `githubUrl` for each project to point to the specific repository rather than the profile page:
```ts
githubUrl: 'https://github.com/nahdiya-niyas/nexus',
```

---

### 7. Add More Certifications

In `src/data/profile.ts`, add entries to the `certifications` array following the existing pattern.

---

### 8. Update Contact Form (Optional)

The contact form currently opens your email client via `mailto:`. For a form that sends directly without opening an email client, replace the form submission logic in `src/components/Contact.tsx` with a service like:
- [Formspree](https://formspree.io) — free tier available
- [EmailJS](https://emailjs.com) — free tier available

---

## Project Structure

```
src/
├── App.tsx                    # Router setup
├── main.tsx                   # Entry point
├── index.css                  # Global styles + Tailwind directives
├── components/
│   ├── Navbar.tsx             # Responsive navigation
│   ├── Hero.tsx               # Hero section with terminal animation
│   ├── About.tsx              # About + profile image
│   ├── Skills.tsx             # Technical skills grid
│   ├── Projects.tsx           # Filterable project cards
│   ├── Certifications.tsx     # Certifications & internships
│   ├── Leadership.tsx         # Extracurricular experience
│   ├── Education.tsx          # Education section
│   ├── Contact.tsx            # Contact form + social links
│   └── Footer.tsx             # Footer
├── pages/
│   ├── HomePage.tsx           # Assembles all sections
│   └── ProjectCaseStudy.tsx   # Case study pages (/projects/:id)
├── data/
│   ├── profile.ts             # ← Your personal details, certs, leadership
│   ├── projects.ts            # ← All project data
│   └── skills.ts              # ← Skills by category
└── hooks/
    └── useInView.ts           # Intersection Observer hook for animations
```

---

## Deployment

### GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

### Vercel (recommended)

1. Push this repo to GitHub.
2. Import the repo on [vercel.com](https://vercel.com).
3. Vercel auto-detects Vite — click Deploy.

### Netlify

Drag and drop the `dist/` folder to Netlify's drop zone, or connect your GitHub repo.

---

## Image Replacement Summary

| Image | Path | Purpose |
|-------|------|---------|
| Profile photo | `public/images/profile/profile-photo.jpg` | About section |
| Cover image | `public/images/profile/cover-image.jpg` | Hero/banner |
| NEXUS screenshot | `public/images/projects/nexus-screenshot.jpg` | Project card |
| StudyFlow screenshot | `public/images/projects/studyflow-screenshot.jpg` | Project card |
| PennyWise screenshot | `public/images/projects/pennywise-screenshot.jpg` | Project card |
| Serverless API screenshot | `public/images/projects/serverless-screenshot.jpg` | Project card |
| AWS Labs screenshot | `public/images/projects/aws-labs-screenshot.jpg` | Project card |
| Food Saver screenshot | `public/images/projects/foodsaver-screenshot.jpg` | Project card |
| Smart Feeder screenshot | `public/images/projects/petfeeder-screenshot.jpg` | Project card |
| Codomax cert | `public/images/certs/codomax.jpg` | Certifications section |
