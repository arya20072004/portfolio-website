# Arya Borhade — Personal Portfolio

A modern, responsive personal portfolio website built with React.js (Vite) and plain CSS. Features dark/light theme toggle, particle background, typing animations, and a contact form powered by EmailJS.

![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![CSS](https://img.shields.io/badge/Styling-Plain%20CSS-orange)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📧 EmailJS Configuration

To enable the contact form:

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create an **Email Service** (e.g., Gmail)
3. Create an **Email Template** with these variables:
   - `{{from_name}}` — Sender's name
   - `{{from_email}}` — Sender's email
   - `{{subject}}` — Message subject
   - `{{message}}` — Message body
4. Open `src/components/Contact.jsx` and replace:
   ```javascript
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'    // e.g., 'service_abc123'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g., 'template_xyz789'
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'     // e.g., 'AbCdEfGhIjKlMn'
   ```

## 🖼️ Replacing Placeholder Assets

### Profile Photo
Replace `public/profile.jpg` with your photo:
- Recommended: Square image, minimum 400×400px
- Format: JPG or PNG

### Resume
The resume button links to your Google Drive URL. To use a local PDF instead:
1. Place your resume at `public/resume.pdf`
2. In `src/components/Hero.jsx`, change the resume link `href` to `/resume.pdf`

## 🌐 Deploying to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com/) and import your repository
3. Vercel auto-detects Vite — no configuration needed
4. Click **Deploy**

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

## 🎨 Features

- ⚡ Vite for blazing-fast development
- 🌗 Dark/Light theme with localStorage persistence
- ✨ Particle background with grab-on-hover interaction
- ⌨️ Typing animation in hero section
- 🎯 3D animated orb with rotating rings
- 📱 Fully responsive (mobile-first, breakpoints at 768px and 968px)
- 📧 EmailJS-powered contact form with loading states
- 🔍 SEO meta tags + Open Graph
- ♿ Accessible (aria-labels, semantic HTML)
- 🎨 Custom CSS scrollbar

## 📁 Project Structure

```
src/
├── components/        # React components
├── context/           # Theme context provider
├── styles/            # CSS modules per component
├── App.jsx            # Root component
└── main.jsx           # Entry point
```

## 📝 License

© 2025 Arya Sandeep Borhade. All rights reserved.
