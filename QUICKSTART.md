# Quick Start Guide

## 🚀 Getting Started

Your premium Unlimited Zone fashion website is ready to launch!

### Start Development Server

```bash
cd unlimited-zone-fashion-funnel
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📋 What's Included

✅ **10 Premium Sections:**
- Hero with split-screen layout
- Family Collections (Men/Women/Kids)
- Brand Showcase with scrolling marquee
- Brand Legacy timeline
- Store Locations across India
- Lifestyle storytelling
- Customer testimonials
- Franchise opportunity form
- Instagram gallery
- Premium footer

✅ **Modern Tech Stack:**
- React 18
- Vite (ultra-fast)
- Tailwind CSS
- Framer Motion animations
- Lucide React icons

✅ **Premium Features:**
- Fully responsive design
- Smooth scroll animations
- Hover effects throughout
- Mobile-optimized navigation
- Form validation
- SEO-friendly structure

## 🎨 Customization

### Update Logo
Replace the logo URL in `src/components/Navbar.jsx` and `src/components/Footer.jsx`:
```javascript
src="https://i.postimg.cc/Jz8YqVvZ/logo.png"
```

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  cream: '#F5F1E8',
  beige: '#E8DCC4',
  charcoal: '#2C2C2C',
  gold: '#D4AF37',
  'warm-cream': '#FAF7F0',
}
```

### Update Images
Replace Unsplash URLs in components with your own images.

### Modify Content
Edit text content directly in each component file in `src/components/`

## 📱 Mobile Testing

The site is fully responsive. Test on:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## 🎯 Key Files

- `src/App.jsx` - Main app structure
- `src/components/` - All section components
- `src/index.css` - Global styles
- `tailwind.config.js` - Tailwind configuration

## 🔧 Common Tasks

### Add a new section:
1. Create component in `src/components/`
2. Import in `src/App.jsx`
3. Add to the component tree

### Change fonts:
Update the Google Fonts import in `src/index.css`

### Adjust animations:
Modify Framer Motion props in components

## 📞 Support

For questions or customization help, refer to:
- React docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion

## 🎉 You're All Set!

Your premium fashion franchise website is production-ready. Start the dev server and begin customizing!
