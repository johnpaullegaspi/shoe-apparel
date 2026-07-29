# Velocity — Premium Shoe & Apparel Brand Website

A modern, responsive multi-page static website for a premium footwear and apparel brand.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, categories, featured products, new arrivals, seasonal collections, testimonials, stores, newsletter |
| Collections | `collections.html` | Filterable product grid by category |
| Product Detail | `product.html` | Image gallery, features, colors, sizes, related products |
| About | `about.html` | Brand story, stats, timeline |
| Gallery | `gallery.html` | Masonry image gallery |
| Contact | `contact.html` | Contact form, info cards, Google Maps, store locations |

## Folder Structure

```
shoe-brand-website/
├── index.html, collections.html, product.html, about.html, gallery.html, contact.html
├── css/
│   ├── main.css          # Design system, nav, footer, utilities
│   ├── home.css          # Homepage-specific styles
│   ├── collections.css   # Collections page
│   ├── product.css       # Product detail page
│   ├── about.css         # About page
│   ├── gallery.css       # Gallery page
│   └── contact.css       # Contact page
├── js/
│   └── main.js           # Navigation, animations, carousel, filters, forms
├── content/              # JSON data files (editable via CMS)
│   ├── settings.json
│   ├── hero.json
│   ├── categories.json
│   ├── products.json
│   ├── collections.json
│   ├── testimonials.json
│   ├── stores.json
│   ├── brand.json
│   └── gallery.json
├── admin/                # Sveltia CMS
│   ├── index.html
│   └── config.yml
├── assets/
│   └── images/           # Upload your brand images here
├── netlify.toml          # Netlify config
├── robots.txt            # SEO robots
├── sitemap.xml           # SEO sitemap
└── manifest.json         # PWA manifest
```

## Deployment

### Netlify (Recommended)
1. Zip this folder
2. Drag & drop to [Netlify Drop](https://app.netlify.com/drop)
3. Or connect your Git repo for auto-deploy

### Sveltia CMS Setup
1. Push to GitHub
2. Connect repo to Netlify
3. Enable Netlify Identity + Git Gateway
4. Visit `your-site.com/admin`

## Customization

| What | Where |
|------|-------|
| Brand name | All HTML `<title>` tags, `.nav-logo` text |
| Accent color | `css/main.css` → `:root` → `--color-accent` |
| Contact info | `content/settings.json` + footer sections |
| Google Maps | `contact.html` → iframe `src` |
| Form endpoint | `js/main.js` → replace alert with your endpoint |
| Images | Replace Unsplash URLs with your own |

## Tech Stack

- HTML5 semantic markup
- CSS3 with custom properties (no frameworks)
- Vanilla JavaScript (no frameworks)
- Sveltia CMS for content management
- Netlify for hosting

## License

© 2026 Velocity. All rights reserved.
