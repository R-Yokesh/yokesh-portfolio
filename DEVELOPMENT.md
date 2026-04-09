# Development Guide

Local development setup and customization options.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open browser to http://localhost:3000
```

## File Organization

```
yokesh-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   ├── page.tsx            # Main page content
│   │   └── globals.css         # Global styles & variables
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation menu
│   │   ├── Hero.jsx            # Hero section
│   │   ├── Skills.jsx          # Skills showcase
│   │   ├── Experience.jsx      # Work experience
│   │   ├── Projects.jsx        # Projects gallery
│   │   ├── Contact.jsx         # Contact section
│   │   └── Footer.jsx          # Footer
│   └── data/
│       └── portfolio.js        # All data & content
├── public/                      # Static assets (images, icons, etc)
├── next.config.ts              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies
```

## Customization Guide

### 1. Update Your Information

Edit `src/data/portfolio.js`:

```javascript
export const personalInfo = {
  name: "Yokesh R",                                    // Your name
  title: "Full-Stack Software Engineer",            // Your title
  email: "yokeshravichandran10@gmail.com",          // Your email
  phone: "+91 6369539459",                          // Your phone
  linkedin: "https://linkedin.com/in/yokesh-r-902a01285",  // LinkedIn URL
  github: "https://github.com/R-Yokesh",            // GitHub URL
  location: "Chennai, India",                       // Your location
  summary: "Your professional summary...",          // About you
};
```

### 2. Update Skills

```javascript
export const skills = [
  {
    category: "Programming Languages",
    items: ["JavaScript", "Python", "Java", "TypeScript"]
  },
  {
    category: "Frontend Development",
    items: ["React", "Next.js", "Tailwind CSS", "Vue.js"]
  },
  // Add more categories...
];
```

### 3. Update Experience

```javascript
export const experience = [
  {
    company: "Your Company",
    role: "Your Job Title",
    duration: "Jan 2024 – Present",
    location: "City, Country",
    points: [
      "Achievement 1",
      "Achievement 2",
      "Achievement 3"
    ]
  }
];
```

### 4. Update Projects

```javascript
export const projects = [
  {
    id: 1,
    title: "Project Name",
    subtitle: "Project Type",
    description: "Brief description",
    fullDescription: "Detailed description",
    tags: ["React", "Node.js", "MongoDB"],
    highlights: [
      "Feature 1",
      "Feature 2"
    ],
    keyFeatures: [
      "Key feature 1",
      "Key feature 2"
    ]
  }
];
```

### 3. Customize Colors

Edit `src/app/globals.css`:

```css
:root {
  --bg: #0a0a0f;              /* Dark background */
  --surface: #111118;         /* Slightly lighter surface */
  --accent: #00ff88;          /* Green accent */
  --accent2: #7c3aed;         /* Purple accent */
  --text: #e8e8f0;            /* Light text */
  --muted: #6b6b80;           /* Muted gray text */
}
```

### 4. Add Profile Image

1. Place image in `public/` folder (e.g., `public/profile.jpg`)
2. Add to Hero component:

```jsx
import Image from 'next/image';

function Hero() {
  return (
    <Image
      src="/profile.jpg"
      alt="Profile"
      width={200}
      height={200}
      className="rounded-full"
    />
  );
}
```

### 5. Update Metadata

Edit `src/app/layout.tsx`:

```tsx
export const metadata = {
  title: "Your Name — Your Title",
  description: "Your professional description",
  keywords: ["keyword1", "keyword2", "keyword3"],
  // ... other metadata
};
```

## Framer Motion Animations

Customize animations by editing component files:

```jsx
// Example: Increase animation duration
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}  // Increase from 0.6
>
  Content
</motion.div>

// Example: Add entrance delay
transition={{ delay: 0.3, duration: 0.6 }}

// Example: Add hover scale
whileHover={{ scale: 1.05 }}
```

## Adding New Sections

### 1. Create Component

Create `src/components/NewSection.jsx`:

```jsx
"use client";
import { motion } from "framer-motion";

export default function NewSection() {
  return (
    <section id="newsection" className="py-24 px-6 md:px-20">
      <motion.h2
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        New Section
      </motion.h2>
      {/* Your content */}
    </section>
  );
}
```

### 2. Add to Page

Update `src/app/page.tsx`:

```tsx
import NewSection from "@/components/NewSection";

export default function Home() {
  return (
    <main>
      {/* Other components */}
      <NewSection />
    </main>
  );
}
```

### 3. Update Navbar Links

Edit `src/components/Navbar.jsx`:

```jsx
const links = ["Skills", "Experience", "Projects", "NewSection", "Contact"];
```

## Adding Images & Assets

1. Create `public/` folder (if not exists)
2. Add images: `public/images/my-image.jpg`
3. Use in components:

```jsx
import Image from 'next/image';

<Image
  src="/images/my-image.jpg"
  alt="Description"
  width={300}
  height={300}
  priority  // For above-the-fold images
/>
```

## Styling with Tailwind CSS

### Common Classes Used

```jsx
// Spacing
py-24         // Padding top + bottom
px-6 md:px-20 // Responsive padding

// Typography
text-4xl      // Font size
font-bold     // Font weight
text-center   // Text alignment

// Colors
text-[var(--accent)]    // Using CSS variables
bg-slate-900           // Using Tailwind colors
text-white             // Basic colors

// Responsive
md:text-5xl   // Tablet+
lg:grid-cols-3 // Desktop+
```

### Create Variants

```jsx
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

<motion.div variants={variants} initial="hidden" animate="visible">
  Content
</motion.div>
```

## Performance Tips

### 1. Image Optimization
```jsx
// Always use Next.js Image component
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={400}
  height={300}
  placeholder="blur"  // Show blur while loading
  priority           // For above-fold images
/>
```

### 2. Dynamic Imports
```jsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(
  () => import('@/components/HeavyComponent'),
  { loading: () => <p>Loading...</p> }
);
```

### 3. Code Splitting
- Next.js automatically code-splits by route
- Components load only when needed

### 4. Lazy Loading
```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, margin: '-100px' }}
>
  // Loads when in viewport
</motion.div>
```

## Testing

### Lint Check
```bash
npm run lint

# Fix automatically
npx eslint . --fix
```

### Build Test
```bash
npm run build

# Test production build locally
npm run start
```

### Performance Audit
```bash
# Using Lighthouse in Chrome DevTools
# or
npm install -g lighthouse
lighthouse https://localhost:3000
```

## Browser DevTools

### React DevTools
- Extension: [React DevTools](https://react-devtools-tutorial.vercel.app/)
- Inspect component props, state, rendering

### Framer Motion Inspector
- Visualize animations in real-time
- Debug animation issues

### Chrome DevTools
- Performance tab: Check rendering performance
- Network tab: Check asset loading
- Console: Check for errors/warnings

## Common Issues & Solutions

### Issue: Styles not applying
**Solution**: 
- Check class spelling
- Ensure using exact Tailwind class names
- Rebuild: `npm run build`
- Clear cache: `rm -rf .next && npm run dev`

### Issue: Animation not playing
**Solution**:
- Check `whileInView` prop on component
- Ensure viewport margin is correct
- Check browser console for errors

### Issue: Slow performance
**Solution**:
- Use React DevTools Profiler
- Check image sizes
- Reduce re-renders with useMemo
- Profile with Performance tab

### Issue: Fonts not loading
**Solution**:
- Check Google Fonts import in layout.tsx
- Clear browser cache (Ctrl+Shift+Delete)
- Check Network tab for font loading errors

## Debugging Tips

### Console Logging
```jsx
console.log('Variable:', variable);
console.table(array); // For arrays
console.group('Label'); // Group logs
```

### React DevTools
1. Install browser extension
2. Open DevTools
3. Go to "React" tab
4. Inspect component tree
5. Check props and state

### Framer Motion Debugging
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ type: "spring" }}
  onAnimationComplete={() => console.log('Animation done!')}
>
  Content
</motion.div>
```

## Git Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push origin main

# Pull latest
git pull origin main
```

## Useful Commands

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Upgrade all packages
npm outdated
npm update

# Security audit
npm audit
npm audit fix

# Check for unused packages
npm prune

# Production build
NODE_ENV=production npm run build
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SITE_NAME="Yokesh R"
NEXT_PUBLIC_GA_ID="your-ga-id"
```

Access in components:
```jsx
const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
```

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **MDN Web Docs**: https://developer.mozilla.org

---

Happy coding! 🚀
