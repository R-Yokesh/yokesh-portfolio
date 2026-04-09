# Deployment Guide - Yokesh R Portfolio

This guide covers all deployment options for your portfolio website.

## Pre-deployment Checklist

- [x] Test locally: `npm run dev`
- [x] Build successfully: `npm run build`
- [x] Lint check: `npm run lint` (fix any errors)
- [x] Update `src/data/portfolio.js` with your latest info
- [x] Update meta tags in `src/app/layout.tsx` (if needed)
- [x] Test on multiple devices/browsers

## Option 1: Vercel (Recommended - Easiest)

Vercel is the creator of Next.js and provides the best experience for Next.js apps.

### Method A: Git Integration

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Next.js configuration
6. Click "Deploy"
7. Your site is live! 🎉

**Automatic Deployments**: Every push to main branch auto-deploys

### Method B: CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production
vercel --prod
```

**Custom Domain**:
1. In Vercel dashboard, go to Settings → Domains
2. Add your domain
3. Update DNS records (Vercel will provide instructions)

## Option 2: Netlify

### Method A: Git Integration

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your repository
5. Build Settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Method B: Manual Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

## Option 3: AWS Amplify

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Configure
amplify configure

# Initialize
amplify init

# Deploy
amplify publish
```

## Option 4: GitHub Pages

Not recommended for Next.js with SSR. Use static export if needed:

```bash
# Update next.config.ts
output: 'export'

# Build
npm run build

# Deploy 'out' folder to GitHub Pages
```

## Option 5: Docker (Heroku/Railway/Any VPS)

### Docker Setup

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source
COPY . .

# Build app
RUN npm run build

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
```

Create `.dockerignore`:
```
node_modules
npm-debug.log
.git
.gitignore
README.md
.next
```

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-portfolio-name

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Select your repo
5. Railway auto-detects Next.js
6. Deploy automatically

### Deploy to DigitalOcean App Platform

1. Go to [digitalocean.com](https://www.digitalocean.com)
2. Create new App
3. Connect GitHub repo
4. DigitalOcean builds and deploys
5. Get your live URL

## Option 6: Manual VPS Deployment (Ubuntu/CentOS)

```bash
# SSH into server
ssh user@your-server.com

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/your-username/your-portfolio.git
cd your-portfolio

# Install dependencies
npm ci --only=production

# Build
npm run build

# Install PM2 (process manager)
npm install -g pm2

# Start app with PM2
pm2 start npm --name "portfolio" -- start

# Make it auto-start on reboot
pm2 startup
pm2 save

# Setup Nginx reverse proxy (optional but recommended)
sudo apt install nginx

# Create config: /etc/nginx/sites-available/portfolio
server {
  server_name your-domain.com;
  
  location / {
    proxy_pass http://localhost:3000;
  }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Setup SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Post-Deployment

### 1. Setup Custom Domain

Choose your domain registrar and point DNS to your hosting:

**For Vercel/Netlify**: 
- Add domain in dashboard
- Update DNS A/CNAME records

**For VPS**:
- Point A record to your server IP
- Or use CNAME if provider supports it

### 2. Enable HTTPS

- **Vercel/Netlify**: Automatic (Let's Encrypt)
- **VPS**: Use Certbot (shown above)

### 3. Monitor Performance

- **Vercel**: Built-in Analytics dashboard
- **Netlify**: Analytics in dashboard
- **Self-hosted**: Use services like:
  - [StatPing](https://statping.up.railway.app/) (self-hosted)
  - [UptimeRobot](https://uptimerobot.com/) (free)
  - [Datadog](https://www.datadoghq.com/)

### 4. Setup Analytics (Optional)

Add to `src/app/layout.tsx`:

```tsx
// Google Analytics
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
        `}
      </Script>
    </html>
  )
}
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

### Slow Performance
- Run Lighthouse audit
- Check images are optimized
- Enable CDN/caching
- Review bundle size: `npm run build -- --analyze`

### 404 Errors
- Ensure `.next` folder is deployed
- Check routes in `src/app/` structure
- Verify static assets in `public/`

## Monitoring & Maintenance

### Weekly Checks
- Monitor uptime
- Check error logs
- Verify analytics

### Monthly Updates
```bash
# Check for dependency updates
npm outdated

# Update packages
npm update

# Review security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Yearly Tasks
- Renew SSL certificates (if manual VPS)
- Update Node.js version
- Review and optimize dependencies

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/
- **Next.js Docs**: https://nextjs.org/docs/deployment
- **Community**: https://github.com/vercel/next.js/discussions

---

**Your portfolio is now deployment-ready!** 🚀
