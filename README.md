# Agentics.Ventures — Startup Studio Landing Page

> **Live site:** [agentics.ventures](https://agentics.ventures)  
> **Studio:** [Agentics Foundation](https://agentics.inc) · Part of the Agentics ecosystem

A production-grade static landing page for **Agentics.Ventures** — a startup studio building at the frontier of agentic AI, neurotechnology, quantum computing, and ethical AI infrastructure. Zero dependencies, pure HTML/CSS/JS, deployed to S3/CDN.

---

## Table of Contents

- [Design System](#design-system)
- [Venture Categories](#venture-categories)
- [File Structure](#file-structure)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [Sections Overview](#sections-overview)
- [Customization](#customization)

---

## Design System

### Concept & Aesthetic Direction

> **Bold / Creative / Tech** — authority without arrogance, frontier without hype.

The visual identity uses two font families from [Fontshare](https://www.fontshare.com/):

| Role | Font | Usage |
|------|------|-------|
| Display | **Clash Display** | All headings, section titles, hero copy, card names |
| Body | **Satoshi** | Body copy, nav links, labels, metadata, buttons |

Fonts are loaded via Fontshare CDN — no local files required.

### Color Palette

Two modes are supported: **dark** (default) and **light** — toggled via the header sun/moon button. The system respects `prefers-color-scheme` on first load.

#### Dark Mode (Default)

| Token | Hex | Role |
|-------|-----|------|
| `--color-bg` | `#0b0b0a` | Page background |
| `--color-surface` | `#111110` | Card / section surfaces |
| `--color-text` | `#e8e8e3` | Primary text |
| `--color-text-muted` | `#7a7a74` | Secondary text |
| `--color-accent` | `#26c6b4` | Electric teal — CTAs, links, highlights |
| `--color-accent-alt` | `#a78bfa` | Violet — secondary accent, gradients |
| `--color-border` | `#2e2e2b` | Borders and dividers |

#### Light Mode

| Token | Hex | Role |
|-------|-----|------|
| `--color-bg` | `#f4f4f2` | Page background |
| `--color-surface` | `#ffffff` | Card / section surfaces |
| `--color-text` | `#111110` | Primary text |
| `--color-accent` | `#00897b` | Deep teal — CTAs, links, highlights |
| `--color-accent-alt` | `#7c3aed` | Violet — secondary accent |

### Type Scale

Fluid type using `clamp()` — all sizes scale smoothly between mobile and desktop:

```css
--text-xs:   clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);  /* 12–14px — labels, metadata */
--text-sm:   clamp(0.875rem, 0.8rem + 0.35vw, 1rem);     /* 14–16px — buttons, nav */
--text-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);    /* 16–18px — body copy */
--text-lg:   clamp(1.125rem, 1rem + 0.75vw, 1.5rem);     /* 18–24px — section headings */
--text-xl:   clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem);    /* 24–36px — page titles */
--text-2xl:  clamp(2rem, 1.2rem + 2.5vw, 3.5rem);        /* 32–56px — section heroes */
--text-hero: clamp(3rem, 0.5rem + 7vw, 7.5rem);          /* 48–120px — main hero only */
```

### Spacing

4px base unit, consistent spacing tokens from `--space-1` (4px) to `--space-32` (128px).

### Motion

- **Scroll reveal** — all major elements animate in using `IntersectionObserver` with `opacity` + `translateY` transitions
- **Hero parallax** — orb elements follow mouse position on desktop
- **Node pulse** — SVG network nodes animate with `@keyframes pulse-node`
- **Ethics ring** — SVG ring chart spins at 60s/rotation (respects `prefers-reduced-motion`)
- **Scroll indicator** — animated line in the hero section

All animations are disabled when `prefers-reduced-motion: reduce` is set.

---

## Venture Categories

The portfolio section features 18 hand-curated ventures across 6 categories, all drawn from the active domain portfolio. Each card links to its live site.

### Agentic AI
Autonomous multi-agent systems, coordination protocols, and enterprise automation.

| Venture | Domain | Description |
|---------|--------|-------------|
| Meta-Agentics | meta-agentics.com | Collective intelligence and emergent agent coordination |
| CoAgentHub | coagenthub.com | Decentralized agent collaboration for DAOs and DeFi |
| MCP SuperAssistant | mcpsuperassistant.com | Universal Model Context Protocol assistant hub |
| Proactive Automation | proactive-automation.com | Anticipatory AI workflows for enterprise |
| InterAgentNet | interagentnet.com | Global agent-to-agent communication network |

### Neurotechnology
Brain-computer interfaces, edge AI hardware, and cognitive augmentation.

| Venture | Domain | Description |
|---------|--------|-------------|
| Trinity Device | trinitydevice.com / trinitypuck.com | Portable AI hardware with 45 TOPS NPU, 18hr battery |
| BCI Genesis | bcigenesis.com | BCI meets synthetic biology for cognitive enhancement |
| NeuroCybernetics | neurocybernetic.com | Bidirectional neural interface standards |

### Quantum
Quantum algorithms, post-quantum cryptography, and quantum-AI integration.

| Venture | Domain | Description |
|---------|--------|-------------|
| Quantum Phase | quantum-phase.com | QAOA-based agentic quantum computing applications |
| QBit Insight | qbitinsight.com | Quantum analytics for enterprise teams |
| Cryptixor | cryptixor.com | Post-quantum cryptography infrastructure |

### Ethics & Governance
Accountability frameworks, policy advocacy, and responsible AI standards.

| Venture | Domain | Description |
|---------|--------|-------------|
| Ethics in Silicon | ethicsinsilicon.com | Investigative journalism on technology accountability |
| Sovereign AI | sovereign-ai.com | National AI governance frameworks |
| Silicon Ethics | siliconethics.com | Practical ethics toolkits for tech organizations |

### DeFi & DAO
Decentralized finance, DAO tooling, and on-chain governance infrastructure.

| Venture | Domain | Description |
|---------|--------|-------------|
| DAO Factory | dao-factory.com | Infrastructure for spinning up and governing DAOs |
| Crypto DAO | crypto-dao.com | Complete toolkit for crypto-native DAO creation |
| Escrow Chain | escrow-chain.com | Trustless on-chain escrow infrastructure |

### Science
Programmable research, decentralized peer review, and science-as-code.

| Venture | Domain | Description |
|---------|--------|-------------|
| Programmable Research | programmableresearch.com | Self-executing smart-contract-verified research pipelines |
| Co-Science | co-science.com | Collaborative science platform for open discovery |
| HypothesisChain | hypothesischain.com | Blockchain-verified scientific hypothesis tracking |

---

## File Structure

```
agentics-ventures/
├── index.html      # Full single-page site (all sections inline)
├── style.css       # Design system + all component styles (~1,400 lines)
├── main.js         # Interactivity: dark mode, mobile nav, filters, forms (~210 lines)
├── favicon.svg     # Hexagonal node mark favicon
└── README.md       # This file
```

The site is intentionally a **zero-dependency static bundle** — no build step, no npm, no framework. The only external requests are:
- Fontshare CDN (Clash Display + Satoshi fonts)

---

## Local Development

No build tools required. Open directly in a browser:

```bash
# Clone the repo
git clone https://github.com/garyramah/agentics-ventures.git
cd agentics-ventures

# Open in browser (macOS)
open index.html

# Or serve with Python (recommended — avoids font CORS issues)
python3 -m http.server 3000
# → visit http://localhost:3000
```

For live reload during development, use any static server:

```bash
# npx serve
npx serve .

# VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

## Deployment

The site is a static bundle — deploy anywhere that serves static files.

### Perplexity Computer (current)
The site is deployed via Perplexity Computer's S3 static hosting. To redeploy after edits, re-run the `deploy_website` tool with the same project path.

### Netlify (recommended for production)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --dir . --prod
```

### Vercel
```bash
npx vercel --prod
```

### GitHub Pages
```bash
# In your repo settings → Pages → Source: Deploy from branch → main → / (root)
# The site will be live at https://garyramah.github.io/agentics-ventures/
```

### AWS S3 + CloudFront
```bash
# Sync to S3
aws s3 sync . s3://your-bucket-name --delete --exclude ".git/*"

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Custom Domain (agentics.ventures)
Once deployed to your hosting provider, point your DNS:
```
CNAME  agentics.ventures  →  your-deployment-url
```

---

## Sections Overview

| Section | ID | Description |
|---------|----|-------------|
| Hero | `#hero` | Full-screen animated intro with node network SVG |
| Mission | `#mission` | Four pillars in asymmetric editorial layout |
| Foundation | `#foundation` | Agentics Foundation card stack + program overview |
| Portfolio | `#portfolio` | 18 ventures with category filter tabs |
| Ethics | `#ethics` | Four-part framework with animated ring chart |
| Community | `#community` | Four audience pathways + newsletter signup |
| Insights | `#blog` | Editorial grid of four essay teasers |
| Contact | `#contact` | Inquiry form with dropdown by type |

All sections use smooth scroll navigation via anchor links.

---

## Customization

### Adding a New Venture Card

In `index.html`, add an `<article>` block inside `#portfolio-grid`:

```html
<article class="venture-card" data-category="agentic" data-url="https://your-venture.com/">
  <div class="vc-category">Agentic AI</div>
  <div class="vc-icon" aria-hidden="true">
    <!-- SVG icon -->
  </div>
  <h3 class="vc-name">Venture Name</h3>
  <p class="vc-desc">One or two sentence description of the venture.</p>
  <div class="vc-tags"><span>Tag 1</span><span>Tag 2</span></div>
  <a href="https://your-venture.com/" target="_blank" rel="noopener" class="vc-link">View Venture →</a>
</article>
```

Valid `data-category` values: `agentic` · `neuro` · `quantum` · `ethics` · `defi` · `science`

To add a new filter tab, add a matching `<button class="filter-btn" data-filter="your-category">` in the `.portfolio-filters` div and include the matching `data-category` on your cards.

### Changing the Color Palette

Edit the CSS custom properties in `:root` and `[data-theme='dark']` blocks at the top of `style.css`. The two key accent colors are:

```css
/* Light mode */
--color-accent: #00897b;      /* teal */
--color-accent-alt: #7c3aed;  /* violet */

/* Dark mode */
--color-accent: #26c6b4;      /* electric teal */
--color-accent-alt: #a78bfa;  /* soft violet */
```

### Contact Form Integration

The contact form (`#contact-form`) currently simulates submission. To wire it to a real endpoint:

```javascript
// In main.js, replace the setTimeout simulation with:
const res = await fetch('https://your-api.com/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, type, message })
});
```

Compatible services: [Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/forms/setup/), [EmailJS](https://www.emailjs.com/), or your own FastAPI/Express endpoint.

---

## License

© 2025–2026 Agentics.Ventures. Part of the Agentics ecosystem.  
Source code available for reference and collaboration — contact [hello@agentics.ventures](mailto:hello@agentics.ventures) for licensing inquiries.

---

*Built with [Perplexity Computer](https://perplexity.ai/computer) · Clash Display + Satoshi via [Fontshare](https://www.fontshare.com/) · Zero dependencies*
