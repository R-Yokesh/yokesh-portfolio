# Yokesh R — Full-Stack Software Engineer Portfolio

A modern, responsive portfolio website built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**. Features smooth animations, dark mode, and is fully optimized for deployment.

## 🚀 Tech Stack

- **Framework**: Next.js 16.2.3
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion v12.38.0
- **Fonts**: Google Fonts (Syne, Space Mono)
- **Language**: TypeScript + JavaScript

## ✨ Features

- ✅ **Fully Responsive** - Mobile, tablet, and desktop optimized
- ✅ **Smooth Animations** - Professional Framer Motion transitions
- ✅ **Dark Mode** - Beautiful dark theme with accent colors
- ✅ **Performance Optimized** - Image optimization, code splitting, lazy loading
- ✅ **SEO Friendly** - Proper meta tags, OpenGraph, structured data
- ✅ **Accessibility** - WCAG compliant, keyboard navigation
- ✅ **Fast Loading** - Optimized for Lighthouse scores
- ✅ **Production Ready** - Security headers, best practices

## 📋 Sections

1. **Navbar** - Sticky navigation with smooth scroll
2. **Hero** - Introduction with description and CTA buttons
3. **Skills** - Technical skills organized by category
4. **Experience** - Work experience with timeline
5. **Projects** - Detailed project showcase with expandable details
6. **Contact** - Contact information and social links
7. **Footer** - Quick links and copyright

## 🛠️ Development

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Clone the project
git clone <repo-url>
cd yokesh-portfolio

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
# or
yarn build
yarn start
# or
pnpm build
pnpm start
```

### Linting

```bash
npm run lint
# or
yarn lint
# or
pnpm lint
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.jsx          # Navigation component
│   ├── Hero.jsx            # Hero section
│   ├── Skills.jsx          # Skills showcase
│   ├── Experience.jsx      # Work experience
│   ├── Projects.jsx        # Projects with expandable details
│   ├── Contact.jsx         # Contact section
│   └── Footer.jsx          # Footer
└── data/
    └── portfolio.js        # Resume data & content
```

## 📝 Customization

Edit `src/data/portfolio.js` to update:
- Personal information
- Skills and expertise
- Work experience
- Project details
- Social links
- Education
- Languages

### Example:

```javascript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  // ... other fields
};
```

## 🎨 Colors & Styling

The portfolio uses CSS custom properties for easy theming. Edit `src/app/globals.css`:

```css
:root {
  --bg: #0a0a0f;              /* Background */
  --surface: #111118;         /* Surface */
  --accent: #00ff88;          /* Primary accent (green) */
  --accent2: #7c3aed;         /* Secondary accent (purple) */
  --text: #e8e8f0;            /* Text color */
  --muted: #6b6b80;           /* Muted text */
}
```

## 📊 Performance Optimization

- ✅ Code splitting with dynamic imports
- ✅ Image optimization with Next.js Image component
- ✅ CSS-in-JS optimizations
- ✅ Minification and bundling
- ✅ CDN-ready for static assets
- ✅ Reduced JavaScript bundle size

## 🚢 Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

Or connect your GitHub repo and auto-deploy on push.

### Netlify

```bash
npm run build
# Deploy the '.next' folder as static site
```

### Heroku / Other Platforms

```bash
npm run build
npm run start
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔒 Security Features

- ✅ Content Security Policy headers
- ✅ XSS protection
- ✅ CSRF prevention
- ✅ Secure headers configured
- ✅ No source maps in production
- ✅ Referrer policy

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Lighthouse Scores Target

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## 📄 License

MIT License - Feel free to use this template for your portfolio.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Contact

- Email: yokeshravichandran10@gmail.com
- Phone: +91 6369539459
- LinkedIn: [yokesh-r-902a01285](https://linkedin.com/in/yokesh-r-902a01285)
- GitHub: [R-Yokesh](https://github.com/R-Yokesh)

---

**Built with ❤️ by Yokesh R**
