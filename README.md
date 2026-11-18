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
| `index.html` | The content and structure (headings, text, links, form) |
| `style.css` | All the colours, spacing, layout and animations |
| `script.js` | Mobile menu, dark/light toggle, scroll animations, form feedback |

You can rebuild the whole site without ever touching `script.js`.

---

## 3. Make it yours

> **Status:** already personalized for **Oloyede Elisha** — name, email
> `oloyedeelisha80@gmail.com`, WhatsApp `+234 703 457 4810`, projects and about copy.
> Still to do: save your picture as `avatar.png` in this folder, and click the one-time
> confirmation link FormSubmit emails you the first time the contact form is used.

Search for these placeholders and replace them:

| Find | Replace with |
| --- | --- |
| `Your Name` | your real name (appears in the header, hero, footer, `<title>`) |
| `YourName` | your brand/logo text |
| `YN` | your initials (the avatar box) |
| `A short line about what you do` | e.g. "Frontend developer & problem solver" |
| `you@example.com` | your email (appears twice) |
| `https://wa.me/2340000000000` | your WhatsApp link: `wa.me/` + country code + number, no `+` or spaces |
| `Lagos, Nigeria` | your city |

Then edit the copy in these sections:
- **Hero** — the `lead` paragraph
- **About** — the two paragraphs and the "facts" list
- **Projects** — each `<article class="card">` is one project. Update the title, text,
  chips (technologies), year, and the `href` on `card-link` (point it at a live demo or repo)
- **Skills** — the three groups of chips
- **Contact** — email, WhatsApp, and the form

### Change the colours
Open `style.css` and look at the top:

```css
:root {
  --accent: #6c8cff;    /* main brand colour */
  --accent-2: #8f6cff;  /* gradient partner */
  --bg: #0b0d12;        /* page background */
}
```

Change those three values and the whole site updates. The `[data-theme="light"]` block
further down controls the light theme.

### Add a real photo
1. Save your photo as `photo.jpg` inside this folder.
2. In `index.html`, replace the avatar block:

```html
<div class="avatar" aria-hidden="true">YN</div>
```

with:

```html
<img class="avatar" src="photo.jpg" alt="Photo of Your Name" />
```

The `.avatar` style already handles the size and rounded corners.

---

## 4. Make the contact form actually send

Right now the form points at a placeholder, so it will only show a hint message.
The free fix takes about two minutes:

1. Go to <https://formspree.io> and create a free account.
2. Create a new form and copy the ID it gives you (looks like `xyzabcd`).
3. In `index.html`, replace `YOUR_FORM_ID`:

```html
<form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

Now messages arrive in your email. Same idea works with <https://getform.io> or
<https://web3forms.com>.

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
- [ ] Email and WhatsApp links tested on your phone
- [ ] Form connected to Formspree and tested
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
