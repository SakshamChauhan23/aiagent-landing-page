# 🚀 Quick Start Guide

**Get your RainesDev.ai landing page live in 5 steps!**

---

## ⚡ Super Quick (5 Minutes)

### Step 1: Preview Locally
```bash
# Just open the file in your browser
open index.html

# OR use Python server
python3 -m http.server 8000
# Visit: http://localhost:8000
```

### Step 2: Deploy to Netlify (Easiest)
1. Go to https://netlify.com
2. Sign up/login
3. Drag & drop the entire `RainesDev` folder
4. Done! Your site is live 🎉

**That's it!** Your landing page is now live with a Netlify URL.

---

## 🎨 Before Going Production (30 Minutes)

### Priority 1: Add Avatar Images
```bash
# 1. Create images folder
mkdir images

# 2. Generate/download avatars (see AVATAR_GENERATION.md)
# 3. Save as: sophia-avatar.png, ava-avatar.png, maya-avatar.png

# 4. Update HTML (find and replace in index.html):
# Replace:
<span class="avatar-initial">S</span>

# With:
<img src="images/sophia-avatar.png" alt="Sophia">
```

### Priority 2: Connect Waitlist Form
Edit `script.js` around line 35:

```javascript
async function submitToWaitlist(email) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    });
    return response.json();
}
```

**Popular Options:**
- Mailchimp
- ConvertKit
- Airtable
- Google Sheets (via Apps Script)
- Custom API

### Priority 3: Add Analytics
Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)
**Pros:** Free, easy, automatic HTTPS
```bash
# Via web: Drag & drop folder at netlify.com
# OR via CLI:
npm i -g netlify-cli
netlify deploy
```

### Option 2: Vercel
**Pros:** Fast, great performance
```bash
npm i -g vercel
vercel
```

### Option 3: GitHub Pages
**Pros:** Free with GitHub
```bash
# 1. Create GitHub repo
# 2. Push code
# 3. Enable Pages in Settings
```

### Option 4: Traditional Hosting
**Upload via FTP:**
- FileZilla
- Cyberduck
- cPanel File Manager

Upload all files to `public_html` or `www`

---

## ✅ Quick Testing Checklist

After deployment, test these:

- [ ] Page loads correctly
- [ ] All buttons work
- [ ] Form submission works
- [ ] Mobile view looks good (use phone or browser DevTools)
- [ ] No console errors (F12 → Console tab)

---

## 🎯 What Each File Does

| File | Purpose | Can I Edit? |
|------|---------|-------------|
| `index.html` | Page structure & content | ✅ Yes - Update copy here |
| `styles.css` | All styling & colors | ✅ Yes - Change colors/spacing |
| `script.js` | Interactive features | ⚠️ Careful - Only edit API endpoint |
| `README.md` | Full documentation | ℹ️ Info only |
| Other `.md` files | Guides | ℹ️ Info only |

---

## 🎨 Quick Customizations

### Change Colors
Edit `styles.css` (top of file):
```css
:root {
    --raines-blue: #2A4AF5;    /* Your primary color */
    --sophia-coral: #FF6F61;   /* Sophia's accent */
    --ava-mint: #4AD7B7;       /* Ava's accent */
    --maya-gold: #F4B547;      /* Maya's accent */
}
```

### Change Copy
Edit `index.html` - all text is clearly labeled with comments

### Change Agent Info
Find each agent's `<div class="agent-card">` section in `index.html`

---

## 🐛 Common Issues

### Forms Not Working
- ✅ Check console for errors (F12)
- ✅ Verify API endpoint in `script.js`
- ✅ Test on live server (not just file://)

### Images Not Loading
- ✅ Check file paths
- ✅ Verify images uploaded to server
- ✅ Check file names match HTML

### Mobile Layout Broken
- ✅ Check viewport meta tag exists
- ✅ Test with real device, not just browser resize
- ✅ Clear cache and reload

### Page Loads Slowly
- ✅ Compress images (use https://squoosh.app)
- ✅ Minify CSS/JS (see README.md)
- ✅ Enable server caching

---

## 📞 Need Help?

### Read These First:
1. **README.md** - Full technical documentation
2. **DEPLOYMENT_CHECKLIST.md** - Complete pre-launch guide
3. **AVATAR_GENERATION.md** - How to create avatar images

### Still Stuck?
- Check browser console for error messages (F12)
- Review code comments in HTML/CSS/JS files
- Google the specific error message

---

## 🎉 You're Ready!

Your landing page has:
- ✅ Modern, premium design
- ✅ Mobile responsive
- ✅ Interactive animations
- ✅ Waitlist form ready
- ✅ Professional code quality

**Next:** Generate avatars → Connect form → Launch! 🚀

---

## 📊 File Reference

```
Essential Files (3):
├── index.html    - The page
├── styles.css    - The design
└── script.js     - The interactivity

Documentation (4):
├── README.md              - Full docs
├── QUICK_START.md         - This file
├── DEPLOYMENT_CHECKLIST.md - Launch guide
└── AVATAR_GENERATION.md   - Avatar creation

Reference (3):
├── prd.txt               - Requirements
├── brand_guidelnes.txt   - Design specs
└── Avtaar_concepts.txt   - Avatar ideas
```

---

**Time to Launch:** 5 minutes to 1 hour (depending on customization)

**Good luck! 🚀**
