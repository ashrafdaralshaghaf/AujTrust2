# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AujTrust is a bilingual professional website for Huthaifa Alqeisi, a master jeweler and certified gemologist specializing in luxury jewelry consulting, brand strategy, and masterclass programs. The site supports English and Arabic with theme switching (light/dark mode).

**Key Features:**
- Bilingual UI (English/Arabic) with localStorage language persistence
- Dark/light theme toggle with CSS custom properties
- Modal request system for services, consultations, and masterclass enrollments
- SEO optimization with schema.org structured data
- Image optimization (WebP with JPEG fallbacks)
- Responsive design with mobile menu

## Development Stack

- **No build process** — static HTML/CSS/JavaScript served directly
- **Server:** Python HTTP server (`http.server` on port 5500)
- **Fonts:** Google Fonts (Playfair Display serif, Lato sans-serif, Tajawal for Arabic)
- **Icons:** Font Awesome 6.5.2
- **Theme colors:** Gold accent (#c9a94d), light (#fdfdfb), dark (#0b0b0b)

## Running the Site

```bash
# Start dev server
python -m http.server 5500

# Then open: http://localhost:5500
```

The server is configured in `.claude/launch.json` for preview mode.

## Architecture & Key Systems

### Internationalization (i18n)

Text content is **not** hardcoded in HTML. Instead:

1. **HTML attribute mapping:** Elements use `data-i18n="key"` attributes (e.g., `<h1 data-i18n="hero_title">`)
2. **Translation source:** `script.js` contains the `translations` object with nested `en` and `ar` keys
3. **Runtime lookup:** `script.js` reads `localStorage('lang')` and applies translations at page load and when language toggles

**When editing text:**
- Update the translation key in `script.js::translations{}`
- The HTML element with matching `data-i18n="key"` will automatically display the new value
- No need to edit HTML files for copy changes

**Example:**
```javascript
// In script.js
const translations = {
  en: { hero_title: "The Art of Timeless Jewelry" },
  ar: { hero_title: "فن المجوهرات الخالدة" }
};

// In HTML
<h1 data-i18n="hero_title">Default text (replaced at runtime)</h1>
```

### Theme System

**Light/Dark Mode:**
- Toggle button in navbar (`#themeToggle`)
- Theme stored in `localStorage('theme')`
- CSS driven by `[data-theme="dark"]` selector on `<html>`
- All colors defined as CSS custom properties (`:root` for light, `[data-theme="dark"]` for dark)

**Color variables:**
```css
--bg, --bg-alt         /* Background colors */
--text, --text-muted   /* Text colors */
--gold, --gold-light, --gold-dark  /* Accent palette */
--card, --border, --shadow, --nav-bg, --overlay
```

### Modal Request System

A **separate, self-contained component** handles service/consultation/masterclass requests:

**Trigger:** Any link with `data-modal-type` and optional `data-modal-label`:
```html
<a href="contact.html" data-modal-type="service" data-modal-label="Gem Appraisal">Request</a>
```

**Valid types:** `"service"`, `"consultation"`, `"masterclass"`

**Implementation:**
- `modal-form.js` — standalone modal logic with its own i18n (`MODAL_T` object)
- `modal-form.css` — modal styling
- No dependency on main `script.js`; reads language from `localStorage('lang')`

**Form fields:**
- Full Name, Email, Country Code, Phone, Message
- Client-side validation (name, email, phone required)
- Success/error messages in current language

### File Organization

```
AujTrust/
├── HTML Pages
│   ├── index.html                    (Home)
│   ├── services.html                 (Service details)
│   ├── consultations.html            (Consultation types)
│   ├── masterclass.html              (Program overview + modules)
│   ├── masterclass-prog[1-6].html    (Individual modules)
│   ├── contact.html                  (Contact page + quick request channels)
│   └── legal.html                    (Privacy, Terms, Refund policies)
├── CSS
│   ├── style.css                     (Global styling, theme variables)
│   └── modal-form.css                (Modal component styling)
├── JavaScript
│   ├── script.js                     (Translations, language/theme toggle, animations)
│   └── modal-form.js                 (Modal form logic, validation, submission)
├── Images/
│   ├── huthaifa-*.webp/jpg           (Portrait, class, workshop, presenting, speaking photos)
│   └── img1.webp/jpg
├── SEO & Config
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── logo.svg                      (Brand mark + text logo)
│   └── .claude/
│       ├── launch.json               (Dev server config)
│       └── settings.local.json       (Permissions)
```

### Styling Patterns

**CSS Custom Properties (Theme Variables):**
All styling uses CSS variables for theme support. Update `:root` and `[data-theme="dark"]` for new colors.

**Responsive Grid:**
Cards use `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` for responsive layouts. Adjust `minmax()` values to control breakpoints.

**Animations:**
- Fade-in: `.fade-in` class with intersection observer in `script.js`
- Hover effects: `transform: translateY(-4px)`, `box-shadow` on cards
- Language-specific text: `.en-text`, `.ar-text` classes toggle visibility per language

## Common Development Tasks

### Adding/Editing Page Content

1. **Find the translation key** in `script.js::translations`
2. **Update both `en` and `ar` entries** (even if one is empty, maintain structure)
3. **Save** — no rebuild needed; refresh browser to see changes

### Adding a New Service or Feature

1. Update translations for all labels in `script.js`
2. Add HTML structure with `data-i18n="key"` attributes
3. Add CSS in `style.css` (use existing CSS variables for colors)
4. Test in both light/dark modes and both languages

### Updating Images

Image paths are documented with `<!-- EDIT IMAGE: ... -->` comments in HTML:
- Replace image `src` paths and update `alt` text
- Provide both `.webp` (modern) and `.jpg` (fallback) versions in the `<picture>` element
- Keep images in `/images` folder
- Update `og:image` and Twitter meta tags in each `<head>` for social sharing

### Modifying Colors/Theme

1. Update CSS variables in `style.css` `:root` (light theme)
2. Update corresponding `[data-theme="dark"]` variables
3. Gold accent: currently `#c9a94d` (light theme) and `#d4b45c` (dark theme)

### Adding a New Page

1. Create `.html` file with full `<head>` meta tags (copy from existing page for consistency)
2. Add all new text as translation keys in `script.js::translations{en:{}, ar:{}}`
3. Link in navbar and footer using same `data-i18n` pattern
4. Include `<script src="script.js"></script>` and `<script src="modal-form.js"></script>` before `</body>`

## Language & Locale Handling

**Storage:** Language preference stored in `localStorage('lang')` as `"en"` or `"ar"`

**RTL Support:** HTML does NOT use `dir="rtl"` globally. Instead:
- `.en-text` / `.ar-text` classes show/hide language-specific content
- Body direction adjusts per language in `script.js` (may be implicit)
- Arabic fonts (Tajawal) are included in Google Fonts link

**When adding new text:**
- Always provide **both English and Arabic** translations
- If unsure about Arabic translation, provide placeholder `""`
- Test in both language modes after saving

## SEO & Open Graph

All pages include:
- `<meta name="description">` and keywords
- `<meta property="og:...">` tags for social sharing
- `<link rel="canonical">` pointing to production domain
- Schema.org `<script type="application/ld+json">` structured data in `index.html`

Update meta tags when:
- Changing page titles
- Adding new services
- Changing production domain (currently `https://www.huthaifaalqeisi.com/`)

## Contact & Request Submission

The modal form (`modal-form.js`) **does not actually submit anywhere** — it shows success/error UI but does not integrate with a backend. To enable actual form submissions:

1. Modify `modal-form.js::submitForm()` to send to an email service (e.g., Formspree, Mailgun)
2. Add API endpoint or service integration
3. Update success/error messages if response differs from current UI

Currently supports:
- Client-side validation
- Placeholder success/error states
- Language-aware messages

## Known Constraints

- **No build step** — all code must work in browsers as-is
- **No database** — static HTML/CSS/JS only
- **No backend** — contact form shows mock success but does not send emails
- **Images served as-is** — no optimization pipeline; pre-optimized WebP/JPEG required
- **Browser compatibility** — uses modern CSS (custom properties, grid, flexbox); targets modern browsers

## Editing Checklist

Before committing changes:

- [ ] Text edits updated in **both** English and Arabic in `script.js`
- [ ] New images include WebP + JPEG fallbacks in `<picture>` tags
- [ ] CSS changes use **existing color variables** (not hardcoded hex)
- [ ] Language toggle tested — all `data-i18n` keys present in translations
- [ ] Theme toggle tested — light/dark modes both work
- [ ] Mobile menu responsive — test on small viewport
- [ ] Links work — internal links, external social/contact links
- [ ] Meta tags (title, description, og:image) updated if page purpose changed
