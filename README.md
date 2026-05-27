# Developer Portfolio

A modern, single-page developer portfolio built with React.js, Vite, Tailwind CSS, and Framer Motion.

## Features

- Sticky navbar with glassmorphism effect
- Hero section with animated text reveal
- About section with hover-tilt photo placeholder
- Technologies grid with staggered animations
- Experience timeline
- Projects cards with hover effects
- Contact section with social links
- Framer Motion animations throughout

## Tech Stack

- **Framework:** React.js with Vite
- **Styling:** Tailwind CSS (Black & White theme)
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Technologies.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

- Update personal information in the component files
- Replace placeholder images with actual project screenshots
- Modify the color scheme in `tailwind.config.js` if needed
- Add more sections or modify existing ones as required