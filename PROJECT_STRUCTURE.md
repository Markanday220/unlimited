# Project Structure

```
unlimited-zone-fashion-funnel/
├── public/                      # Static assets
├── src/
│   ├── components/             # React components
│   │   ├── Navbar.jsx         # Navigation with mobile menu
│   │   ├── Hero.jsx           # Split-screen hero section
│   │   ├── FamilyCollections.jsx  # Men/Women/Kids collections
│   │   ├── BrandShowcase.jsx  # Scrolling brand marquee
│   │   ├── BrandLegacy.jsx    # Timeline & achievements
│   │   ├── StoreLocations.jsx # Location cards
│   │   ├── LifestyleStorytelling.jsx  # Editorial sections
│   │   ├── CustomerMoments.jsx    # Testimonials
│   │   ├── FranchiseOpportunity.jsx  # Lead form
│   │   ├── InstagramGallery.jsx   # Masonry gallery
│   │   └── Footer.jsx         # Footer with links
│   ├── App.jsx                # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
└── README.md               # Documentation
```

## Component Breakdown

### Navbar.jsx
- Fixed navigation with scroll effect
- Mobile hamburger menu
- Smooth scroll links
- CTA button

### Hero.jsx
- Split-screen layout
- Animated typography
- Floating badges
- Parallax image effects
- Scroll indicator

### FamilyCollections.jsx
- Three collection cards (Men/Women/Kids)
- Hover zoom effects
- Animated reveals
- Category descriptions

### BrandShowcase.jsx
- Infinite scrolling marquee
- 75+ brand names
- Dark luxury section
- Statistics grid

### BrandLegacy.jsx
- Timeline layout
- Floating achievement cards
- Editorial imagery
- Company milestones

### StoreLocations.jsx
- Location cards with images
- Contact information
- Get directions links
- Expansion CTA

### LifestyleStorytelling.jsx
- Split editorial sections
- Feature highlights
- Quality promises
- Benefit cards

### CustomerMoments.jsx
- Testimonial cards
- Star ratings
- Customer photos
- Trust indicators

### FranchiseOpportunity.jsx
- Lead generation form
- Benefit cards
- Form validation
- Success message

### InstagramGallery.jsx
- Masonry grid layout
- Hover effects with stats
- Social integration
- Follow CTA

### Footer.jsx
- Multi-column links
- Newsletter signup
- Social media icons
- Contact information

## Styling Approach

- **Tailwind CSS** for utility classes
- **Custom animations** in tailwind.config.js
- **Framer Motion** for complex animations
- **Responsive design** with mobile-first approach
- **Premium shadows** and glassmorphism effects

## Animation Patterns

1. **Fade Up**: Elements fade in while moving up
2. **Slide In**: Horizontal slide animations
3. **Scale**: Hover scale effects
4. **Stagger**: Sequential animation delays
5. **Parallax**: Floating background elements
6. **Marquee**: Infinite scrolling

## Best Practices Used

- Component reusability
- Semantic HTML
- Accessibility considerations
- Performance optimization
- SEO-friendly structure
- Clean code organization
