# Avatar Generation Guide

This guide helps you generate professional AI avatar images for Sophia, Ava, and Maya using AI image generation tools.

## 🎨 Recommended Tools

1. **Midjourney** (Best quality, requires subscription)
   - Website: https://midjourney.com
   - Cost: $10-60/month

2. **DALL-E 3** (Via ChatGPT Plus)
   - Website: https://chat.openai.com
   - Cost: $20/month

3. **Stable Diffusion** (Free, requires setup)
   - Website: https://stablediffusionweb.com
   - Cost: Free

## 📸 Generation Prompts

### Sophia - HR Agent (Coral #FF6F61)

**Primary Prompt:**
```
Professional corporate headshot of a friendly young woman, shoulder-length straight hair,
wearing a soft coral blazer, gentle warm smile, approachable eyes, clean circular
gradient background (coral to soft peach), studio lighting, high quality professional
photography, trustworthy demeanor, HR professional aesthetic, 8k resolution,
photorealistic
```

**Alternative Style (More Illustrated):**
```
Professional digital avatar of a friendly woman, shoulder-length hair, coral blazer,
warm smile, circular gradient background (coral to peach), modern corporate illustration
style, clean and polished, friendly and approachable
```

**Midjourney-Specific:**
```
professional corporate headshot, young woman, shoulder-length hair, coral blazer,
friendly smile, circular gradient background coral to peach, studio lighting,
high quality --ar 1:1 --style raw --v 6
```

---

### Ava - Healthcare Agent (Mint #4AD7B7)

**Primary Prompt:**
```
Professional healthcare headshot of a calm young woman, hair neatly tied in a bun,
wearing soft teal medical scrubs or jacket, gentle caring smile, warm nurturing eyes,
circular gradient background (mint to soft aqua), studio lighting, compassionate
presence, healthcare professional aesthetic, high quality, 8k resolution,
photorealistic
```

**Alternative Style (More Illustrated):**
```
Professional digital avatar of a healthcare worker, hair in bun, teal medical attire,
calm smile, circular gradient background (mint to aqua), modern medical illustration
style, clean and professional, caring demeanor
```

**Midjourney-Specific:**
```
professional healthcare headshot, young woman, hair tied neatly, teal medical jacket,
gentle smile, circular gradient background mint to aqua, studio lighting, caring
presence --ar 1:1 --style raw --v 6
```

---

### Maya - Legal Agent (Amber Gold #F4B547)

**Primary Prompt:**
```
Professional legal headshot of a sharp young woman, medium-length dark hair, wearing
a structured navy blazer, gold earrings, confident composed expression, intelligent
demeanor, circular gradient background (amber to gold), studio lighting, professional
paralegal aesthetic, high quality, 8k resolution, photorealistic
```

**Alternative Style (More Illustrated):**
```
Professional digital avatar of a legal professional, medium-length dark hair, navy
blazer, gold earrings, confident expression, circular gradient background (amber to
gold), modern corporate illustration style, sharp and intelligent
```

**Midjourney-Specific:**
```
professional legal headshot, young woman, medium-length dark hair, navy blazer,
gold earrings, confident expression, circular gradient background amber to gold,
studio lighting, composed presence --ar 1:1 --style raw --v 6
```

---

## 🎯 Technical Specifications

### Image Requirements
- **Dimensions**: 500x500px minimum (1000x1000px recommended)
- **Format**: PNG or WebP
- **Background**: Transparent or circular gradient
- **File Size**: Under 100KB (after optimization)
- **Aspect Ratio**: 1:1 (square)

### Style Guidelines
- **Mood**: Professional but approachable
- **Age**: 25-35 years old appearance
- **Ethnicity**: Diverse representation recommended
- **Expression**: Friendly, confident, trustworthy
- **Lighting**: Soft, even studio lighting
- **Focus**: Face should be central, clear, and well-lit

## 🔧 Post-Processing Steps

### 1. Remove/Adjust Background
Use these free tools:
- **remove.bg** - https://remove.bg (removes background)
- **Canva** - https://canva.com (add circular gradient)
- **Photopea** - https://photopea.com (free Photoshop alternative)

### 2. Create Circular Gradient Background

**For Sophia (Coral):**
- Gradient: `linear-gradient(135deg, #FF6F61 0%, #ff8f85 100%)`

**For Ava (Mint):**
- Gradient: `linear-gradient(135deg, #4AD7B7 0%, #6cebd3 100%)`

**For Maya (Gold):**
- Gradient: `linear-gradient(135deg, #F4B547 0%, #f7cb6e 100%)`

### 3. Optimize Images

Use these tools to compress:

```bash
# Using ImageMagick (command line)
convert sophia-avatar.png -resize 500x500 -quality 85 sophia-avatar-optimized.png

# Or use online tools:
# - TinyPNG: https://tinypng.com
# - Squoosh: https://squoosh.app
```

### 4. Convert to WebP (Optional, Better Performance)

```bash
# Using cwebp
cwebp sophia-avatar.png -q 80 -o sophia-avatar.webp
```

## 📁 File Naming Convention

Save your generated avatars as:
```
sophia-avatar.png (or .webp)
ava-avatar.png (or .webp)
maya-avatar.png (or .webp)
```

## 🔄 Updating the Website

Once you have the avatar images:

### Step 1: Create Images Folder
```bash
mkdir images
mv *-avatar.* images/
```

### Step 2: Update HTML
Replace the avatar placeholder section in `index.html`:

**From:**
```html
<div class="avatar-placeholder">
    <span class="avatar-initial">S</span>
</div>
```

**To:**
```html
<div class="avatar-placeholder">
    <img src="images/sophia-avatar.png" alt="Sophia - HR Agent">
</div>
```

Repeat for Ava and Maya.

### Step 3: Update CSS
Add image styling to `styles.css`:

```css
.avatar-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}
```

### Step 4: Remove Initial Letter
Comment out or remove this CSS rule:

```css
/* .avatar-initial {
    font-size: 64px;
    font-weight: 700;
    color: var(--medium-gray);
} */
```

## 💡 Tips for Best Results

### For Midjourney:
- Use `--ar 1:1` for square images
- Use `--style raw` for more photorealistic results
- Use `--v 6` for latest model
- Add negative prompts: `--no cartoon, anime, illustration`

### For DALL-E 3:
- Be very specific about style and mood
- Request "photorealistic" if you want realistic photos
- Request "professional headshot" explicitly
- Mention "studio lighting" for better quality

### For Stable Diffusion:
- Use models like "Realistic Vision" or "DreamShaper"
- Set steps to 30-50 for better quality
- Use CFG scale of 7-11
- Add negative prompts: "cartoon, anime, low quality, blurry"

## 🚫 What to Avoid

- ❌ Cartoony or anime-style avatars
- ❌ Overly stylized or artistic renderings
- ❌ Poor lighting or low resolution
- ❌ Inappropriate or unprofessional expressions
- ❌ Cluttered backgrounds
- ❌ Watermarks or logos

## 📸 Stock Photo Alternative

If AI generation doesn't work for you, consider premium stock photos:

### Recommended Stock Sites:
1. **Generated Photos** - https://generated.photos (AI-generated faces, royalty-free)
2. **Unsplash** - https://unsplash.com (free professional photos)
3. **Pexels** - https://pexels.com (free professional photos)
4. **Adobe Stock** - https://stock.adobe.com (premium, requires license)

### Search Terms:
- "professional woman headshot coral"
- "healthcare professional woman portrait"
- "legal professional woman headshot"
- "corporate headshot professional woman"

## 🎨 Design Consistency Checklist

- [ ] All avatars have similar lighting
- [ ] All avatars have similar composition (head position, angle)
- [ ] All avatars have consistent background style
- [ ] All avatars are high resolution (minimum 500x500px)
- [ ] All avatars are properly optimized (<100KB each)
- [ ] All avatars match their respective accent colors
- [ ] All avatars convey the right personality (friendly, calm, sharp)

## 🆘 Need Help?

If you're struggling with avatar generation:
1. Consider hiring a designer on Fiverr ($20-50)
2. Use generated.photos for quick AI faces
3. Start with stock photos and customize in Canva

---

**Good luck with your avatar generation!** 🎨
