# My Portfolio Website

A complete, responsive personal portfolio built with plain **HTML, CSS and JavaScript**.
No installs, no build step, no frameworks. Open `index.html` in a browser and it works.

---

## 1. See it

Double-click `index.html`, or right-click → **Open with** → your browser.

Tip: while you work, keep the file open and press **F5** in the browser after each save.

---

## 2. Files

| File | What it does |
| --- | --- |
| `index.html` | The content and structure (headings, text, links) |
| `style.css` | All the colours, spacing, layout and animations |
| `script.js` | Mobile menu, dark/light toggle, scroll animations |

You can rebuild the whole site without ever touching `script.js`.

---

## 3. Make it yours

> **Status:** already personalized for **Oloyede Elisha** — name, X
> `@ElishaErio58279`, GitHub `bardoq`, projects and about copy.
> The site uses the Geist design system (Geist Sans / Geist Mono, monochrome surfaces).
> Avatar is in place as `avatar.png`. There is intentionally no email address or contact
> form — visitors reach out through X or GitHub. Still to do: replace the placeholder
> "View project" link on the trading-bot card.

Search for these placeholders and replace them:

| Find | Replace with |
| --- | --- |
| `Your Name` | your real name (appears in the header, hero, footer, `<title>`) |
| `YourName` | your brand/logo text |
| `YN` | your initials (the avatar box) |
| `A short line about what you do` | e.g. "Frontend developer & problem solver" |
| `https://x.com/yourhandle` | your X profile link |
| `Lagos, Nigeria` | your city |

Then edit the copy in these sections:
- **Hero** — the `lead` paragraph
- **About** — the two paragraphs and the "facts" list
- **Projects** — each `<article class="card">` is one project. Update the title, text,
  chips (technologies), year, and the `href` on `card-link` (point it at a live demo or repo)
- **Skills** — the three groups of chips
- **Contact** — X and GitHub links

### Change the colours
The site is intentionally black and white. Open `style.css` and look at the top:

```css
:root {
  --bg: #000000;       /* page background */
  --text: #ededed;     /* main text */
  --muted: #a1a1a1;    /* secondary text */
  --border: #2e2e2e;   /* hairlines and card outlines */
  --accent: #ededed;   /* focus ring */
}
```

The `[data-theme="light"]` block further down controls the light theme (white background,
black text). Keep `accent` equal to `text` to stay monochrome.

### Change the photo
Replace `avatar.png` with your own picture (a square image works best — it is cropped
with `object-fit: cover`). Keep the same file name and nothing else needs to change.
The `.avatar` style handles the size and rounded corners.

---

## 4. Contact

The site deliberately has no email address and no contact form, so there is no inbox
address in the page source. Visitors contact you through the X and GitHub links in the
hero and the Contact section. To change where they point, edit the `href` values in
`index.html`.

If you ever want a form again, a service like <https://formspree.io>,
<https://getform.io> or <https://web3forms.com> gives you an endpoint that hides the
destination behind a form ID.

---

## 5. Put it online (free)

### Option A — Netlify Drop (fastest, no account needed to test)
1. Go to <https://app.netlify.com/drop>
2. Drag the whole `my-portfolio` folder onto the page.
3. You get a live link in seconds. Create a free account to keep it permanently.

### Option B — GitHub Pages (best long-term)
1. Create a free GitHub account.
2. Create a repository named `yourusername.github.io` (use your actual username).
3. Upload `index.html`, `style.css` and `script.js` to it.
4. Wait a minute, then visit `https://yourusername.github.io`.

Both options give you HTTPS for free. A custom domain (like `yourname.com`) can be
connected later from the host's dashboard; the domain itself costs roughly $10–15/year.

---

## 6. Landing checklist

- [ ] Real name, role and photo in
- [ ] At least 2–3 real projects with working links
- [ ] X and GitHub links tested on your phone
- [ ] Tried it on a phone — menu opens, nothing overflows
- [ ] Lighthouse check (Chrome DevTools → Lighthouse) — aim for 90+ accessibility

---

## 7. Editing tools

**Visual Studio Code** is the right tool, not Visual Studio.

- Visual Studio (the big purple/blue IDE) is for C#, .NET, and large enterprise apps.
  It's heavy and overkill for a static site.
- **Visual Studio Code** (blue icon) is free, light, and has live preview and extensions
  for HTML/CSS. Download: <https://code.visualstudio.com>

Recommended extensions inside VS Code: **Live Server** (right-click `index.html` →
"Open with Live Server"), **Prettier**, and **HTML CSS Support**.
