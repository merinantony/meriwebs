# MERIWEBS — Next-Gen AI & Visual Website Builder Platform

![Meriwebs Platform](assets/img/hero-mockup.png)

**Meriwebs** is an all-in-one AI-powered and visual website builder platform. This repository contains the official showcase and landing website, built using **Jekyll** for seamless deployment on **GitHub Pages**.

---

## 🌟 Key Features of the Meriwebs Platform Website

- **Rich Obsidian Glassmorphism Aesthetic**: Deep `#070B14` obsidian backgrounds, electric violet/cyan/pink neon accents, glowing badges, and smooth micro-animations.
- **Interactive Mini Live Builder Widget**: Let visitors experience the Meriwebs editor directly on the landing page! Test Desktop/Tablet/Mobile viewports, switch theme presets (Cyber Dark, Glassmorphism, Neon, Minimalist), and run simulated AI typewriter text generation.
- **Interactive Template Gallery**: Dynamic category filters (`All`, `SaaS & AI`, `E-Commerce`, `Portfolio`, `Agency`) powered by Jekyll data files (`_data/templates.yml`) with full modal preview popups.
- **Interactive Pricing Billing Toggle**: Switch between Monthly and Annual billing with animated price recalculations and a "Save 20%" badge.
- **Animated Stats & Social Proof**: Counters automatically animate when scrolled into view.
- **Interactive Toast Notifications**: Client-side validation with toast alerts for free trial sign-ups.

---

## 🏗️ Jekyll Project Structure

```
meriwebs/
├── _config.yml                         # Jekyll configuration & GitHub Pages settings
├── Gemfile                             # github-pages gem & Jekyll plugins
├── _data/
│   └── templates.yml                   # Template library data (loops in templates & modals)
├── _layouts/
│   └── default.html                    # Main HTML wrapper (navbar, footer, SEO tags)
├── _includes/
│   ├── hero.html                       # Hero banner with stats & mockup
│   ├── interactive-builder.html        # Interactive live builder demo widget
│   ├── features.html                   # 6 glassmorphism feature cards
│   ├── templates-gallery.html          # Interactive template category filter & grid
│   ├── stats.html                      # Animated stats counters & client logos
│   ├── pricing.html                    # Pricing plans with billing toggle
│   ├── about-timeline.html             # Our story timeline
│   └── contact-form.html               # Free trial & contact form with toast alert
├── css/
│   ├── styles.css                      # Base Bootstrap & grid styles
│   └── meriwebs-premium.css          # Meriwebs glassmorphism design system
├── js/
│   ├── scripts.js                      # Navbar scrollspy & collapse
│   └── meriwebs-interactive.js         # Interactive builder, filters, toggle, stats
├── assets/                             # Icons, logos, and template preview images
├── index.html                          # Main landing page (uses default layout)
└── .github/workflows/
    └── jekyll-gh-pages.yml             # Automatic GitHub Pages CI/CD workflow
```

---

## 🚀 How to Host on GitHub Pages

### Option 1: Automatic Deployment with GitHub Actions (Recommended)
1. Push this repository to GitHub (e.g. `main` or `master` branch).
2. Go to your repository **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. GitHub will automatically detect the included workflow (`.github/workflows/jekyll-gh-pages.yml`), run Jekyll build, and publish your site at `https://<username>.github.io/<repository>/`!

### Option 2: Default Branch Jekyll Building
1. Go to your repository **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **Deploy from a branch** and choose your default branch (`main` or `master`) and folder `/ (root)`.
3. GitHub Pages will natively compile the Jekyll site using the `github-pages` gem.

---

## 💻 Running Locally

If you have Ruby and Bundler installed locally:

```bash
# 1. Install gems
bundle install

# 2. Run local Jekyll development server
bundle exec jekyll serve --livereload

# 3. Open http://localhost:4000 in your browser
```

---

## 📄 License
Copyright © 2026 Meriwebs. All rights reserved.
