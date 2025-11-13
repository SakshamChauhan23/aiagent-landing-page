# RainesDev.ai - AI Agents Landing Page

A modern, Tinder-inspired landing page showcasing three AI agents: Sophia (HR), Ava (Healthcare), and Maya (Legal).

## 🎨 Design Features

- **Dark, premium UI** matching the reference design
- **Profile card layout** inspired by Tinder's swipe interface
- **Agent-specific color accents**:
  - Sophia (HR): Warm Coral `#FF6F61`
  - Ava (Healthcare): Soft Mint `#4AD7B7`
  - Maya (Legal): Amber Gold `#F4B547`
- **Smooth animations** and hover effects
- **Fully responsive** design (mobile, tablet, desktop)
- **Interactive waitlist form** with validation

## 📁 Project Structure

```
RainesDev/
├── index.html          # Main HTML structure
├── styles.css          # Complete design system & styling
├── script.js           # Interactive features & form handling
├── README.md           # This file
├── prd.txt            # Product requirements document
├── brand_guidelnes.txt # Design system specifications
├── Avtaar_concepts.txt # Avatar design concepts
└── reference.png       # Design reference image
```

## 🚀 Quick Start

### Option 1: Open Locally (Simplest)

1. Open `index.html` directly in your browser
2. No server required for basic functionality

### Option 2: Run with Python Server (Recommended)

```bash
# Python 3
python3 -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Run with Node.js

```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000

# Then open: http://localhost:8000
```

### Option 4: Use VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

## 🎯 Key Features Implemented

### ✅ Complete Design System
- CSS variables for consistent theming
- Typography system using Inter font
- Color palette matching brand guidelines
- Spacing and layout tokens

### ✅ Hero Section
- Gradient background
- Clear value proposition
- Primary CTA button

### ✅ Agent Profile Cards
- Three unique agent profiles
- Avatar placeholders with gradient rings
- Agent-specific accent colors
- Capability lists
- "Coming Soon" status badges
- Hover animations with 3D tilt effect

### ✅ Benefits Section
- Grid layout showcasing agent advantages
- Icon + text cards with hover effects

### ✅ Waitlist Form
- Email validation
- Loading states
- Success message animation
- Error handling
- Local storage for demo (replace with real API)

### ✅ Responsive Design
- Mobile-first approach
- Tablet and desktop breakpoints
- Touch-friendly interactions
- Swipeable cards on mobile

### ✅ Interactive Features
- Smooth scroll navigation
- Card hover animations
- 3D tilt effects
- Form validation
- Touch swipe support

## 🔧 Customization Guide

### Update Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --raines-blue: #2A4AF5;
    --sophia-coral: #FF6F61;
    --ava-mint: #4AD7B7;
    --maya-gold: #F4B547;
}
```

### Replace Avatar Placeholders

1. Create/generate avatar images (160x160px recommended)
2. Replace the `.avatar-placeholder` content in `index.html`:

```html
<div class="avatar-placeholder">
    <img src="images/sophia-avatar.png" alt="Sophia">
</div>
```

3. Update CSS to handle images:

```css
.avatar-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### Connect Waitlist Form to Your API

Edit the `submitToWaitlist()` function in `script.js`:

```javascript
async function submitToWaitlist(email) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
    });

    if (!response.ok) {
        throw new Error('Failed to submit email');
    }

    return response.json();
}
```

### Add Analytics Tracking

1. Add Google Analytics to `index.html` (before `</head>`):

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

2. Events are already tracked in `script.js`:
   - `waitlist_signup` - When user submits email
   - `agent_interest` - When user clicks agent CTA button

## 🎨 Design Tokens Reference

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Raines Blue | `#2A4AF5` | Primary brand color, buttons, accents |
| Deep Navy | `#0C0F1A` | Background, dark sections |
| Sophia Coral | `#FF6F61` | Sophia's accent color |
| Ava Mint | `#4AD7B7` | Ava's accent color |
| Maya Gold | `#F4B547` | Maya's accent color |
| Light Gray | `#EDEFF4` | Body text, light elements |
| Medium Gray | `#9CA3AF` | Secondary text |
| Card Gray | `#1A1D27` | Card backgrounds |
| Card Border | `#2A2E3A` | Card borders |

### Typography

- **Font Family**: Inter (falls back to system fonts)
- **Weights**:
  - 400: Body text
  - 500: Subheadings
  - 600: Buttons, emphasized text
  - 700: Headings

### Spacing Scale

- `--spacing-xs`: 8px
- `--spacing-sm`: 16px
- `--spacing-md`: 24px
- `--spacing-lg`: 40px
- `--spacing-xl`: 64px

### Border Radius

- `--radius-sm`: 8px
- `--radius-md`: 12px
- `--radius-lg`: 16px
- `--radius-pill`: 999px (fully rounded)

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## ⚡ Performance Tips

1. **Optimize Avatar Images**:
   - Use WebP format for smaller file sizes
   - Compress images to ~50KB each
   - Consider lazy loading for below-fold images

2. **Minify Assets**:
   ```bash
   # Minify CSS
   npx cssnano styles.css styles.min.css

   # Minify JavaScript
   npx terser script.js -o script.min.js
   ```

3. **Enable Compression**:
   - Configure your server to enable Gzip/Brotli compression
   - Most hosting platforms do this automatically

## 🚢 Deployment Options

### Netlify (Recommended)

1. Create account at [netlify.com](https://netlify.com)
2. Drag & drop your project folder
3. Done! Your site is live

### Vercel

```bash
npm i -g vercel
vercel
```

### GitHub Pages

1. Create GitHub repository
2. Push code
3. Enable GitHub Pages in Settings
4. Select `main` branch

### Traditional Hosting

Upload all files via FTP/SFTP to your web host's public directory.

## 📝 TODO / Future Enhancements

- [ ] Generate/add real avatar images for agents
- [ ] Connect waitlist form to backend API
- [ ] Add Google Analytics tracking code
- [ ] Implement actual swipe navigation for mobile
- [ ] Add micro-animations on scroll
- [ ] Create blog/resources section
- [ ] Add FAQ section
- [ ] Implement A/B testing for CTAs
- [ ] Add testimonials section
- [ ] Create separate agent detail pages

## 🐛 Known Issues

None currently! If you find bugs, please document them here.

## 📄 License

Proprietary - © 2024 RainesDev.ai

## 💬 Support

For questions or support, reach out to the RainesDev team.

---

**Built with ❤️ using HTML, CSS, and vanilla JavaScript**
# aiagent-landing-page
# aiagent-landing-page
