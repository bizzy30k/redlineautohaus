# Ottawa St Medical Centre — Website

Static multi-page site for **Ottawa St Medical Centre** (1535 Ottawa Street, Windsor, ON).
No build step. No framework. Plain HTML/CSS/JS. Deploys on Vercel, Netlify, or any static host.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, services overview, why, testimonials, FAQ, CTA |
| `mental-health.html` | Mental Health service detail |
| `physical-health.html` | Physical Health service detail |
| `walk-in-clinic.html` | Walk-In Clinic service detail |
| `pharmacy.html` | On-Site Pharmacy service detail |
| `about.html` | Building story + values |
| `contact.html` | Hours, info cards, contact form, embedded map |
| `book.html` | Appointment request form (auto-prefills service from `?service=mental-health`) |

Shared assets: `styles.css`, `script.js`, `vercel.json`.

---

## 3 swaps before launch

Search-and-replace across the project (one time):

| Find | Replace with |
| --- | --- |
| `(519) 253-0000` | Real display phone |
| `+15192530000` | Real `tel:` phone (no spaces, country code) |
| `hello@ottawastmedical.ca` | Real email |

---

## Wire up the forms (≈2 min)

Same Web3Forms pattern as `poof-early-access`:

1. Sign up at **[web3forms.com](https://web3forms.com)** — free, no account needed for setup.
2. Grab your **access key**.
3. In both `book.html` and `contact.html`, find:
   ```html
   <form data-w3f data-w3f-key="" ...>
   ```
   and paste the key into the empty value:
   ```html
   <form data-w3f data-w3f-key="YOUR-KEY-HERE" ...>
   ```
4. Done. Submissions email whatever address you registered.

Until you add the key, both forms run in **preview mode** — the success screen appears but nothing sends, so you can test the UX safely.

---

## Deploy on Vercel (recommended)

Same workflow as your other static sites:

```bash
cd ottawa-st-medical
git init
git add .
git commit -m "Ottawa St Medical site"
gh repo create ottawa-st-medical --public --source=. --push
```

Then on Vercel:
1. Import the GitHub repo.
2. Framework preset: **Other**. No build command. No output directory.
3. Deploy.

`vercel.json` enables clean URLs so `/about` works without `.html`.

---

## Edit cheat-sheet

- **Hours** → `contact.html`, the "Hours" block.
- **FAQ** → `index.html`, each `<details class="faq-item">`.
- **Service blurbs** → the four service HTML files.
- **Colors/fonts** → `:root` block at the top of `styles.css`.
- **Nav links** → each page's `<nav class="nav">` block (kept consistent across files).

---

## Design system (FYI)

- **Fonts**: Fraunces (display, variable) + Manrope (body), via Google Fonts.
- **Palette**: `--navy #0a2540` / `--blue #2c5fb8` / `--cream #faf7f0` / `--accent #c9a55a`.
- **Radius**: 14px standard, 22px for cards/CTA blocks.
- **Container**: 1180px max-width.
- **Mobile breakpoint**: 820px (hero), 880px (nav), 780px (footer/values).

---

## Local preview

Just open `index.html` in a browser. No server needed.
Or, if you'd like Live Reload:
```bash
npx serve .
```
