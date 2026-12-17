Update the typography and colour system of this Next.js + Tailwind jewellery website (Swarnika Jewellers). Do not change layout, content or functionality — only fonts, colours, contrast and text sizes. Apply changes globally through the design tokens so every page updates.

## 1. Fonts (next/font/google in app/layout.tsx)
- Replace Inter with **Jost** (weights 300, 400, 500, 600) as the body/UI font → CSS variable `--font-sans`.
- Keep **Cormorant Garamond** (weights 400, 500, 600) for headings → `--font-serif`.
- Keep **Tiro Devanagari Hindi** for Hindi text.
- Wire both variables into tailwind.config (`fontFamily.sans`, `fontFamily.serif`) and remove every remaining Inter reference.
- Headings: h1 weight 500, letter-spacing -0.01em, line-height 1.1; h2/h3 weight 500.
- Nav menu, eyebrow labels and buttons: uppercase, letter-spacing 0.12em, weight 500.
- Minimum text size 13px (labels/badges), body 16px, product card text 14–15px. Replace all 12px text.

## 2. Colour tokens (tailwind.config + globals.css CSS variables)
| Token | Hex | Use |
|---|---|---|
| maroon | #6E1423 | primary, header bars, headings accents |
| maroon-dark | #4A0D18 | hover / footer |
| gold | #B08A3E | buttons, borders, icons |
| gold-light | #D9BC7A | text ONLY on dark/maroon/photo backgrounds |
| cream | #FAF6F0 | page background |
| sand | #F3EBDD | alternating section / card backgrounds |
| ink | #2B1D16 | main text |
| muted | #6B5B4E | secondary text |
| silver | #8E959C | silver collection accents |
| silver-bg | #F2F3F4 | silver section background |
| emerald | #1F4D3A | small accents only (badges, "New", offer tags) |

Replace old values everywhere: #5A0F1C → maroon, #C9A24A → gold, #E3C984 → gold-light (and only on dark backgrounds; on light backgrounds use gold or maroon instead), #FBF6EE → cream, #1F1A17 → ink, #BFC3C7 → silver.

## 3. Contrast fixes
- Gold buttons: background gold, text ink (#2B1D16), hover background #9A7733. Outline buttons: 1px gold border, ink text.
- Collection tiles (Mandir, Vivaah, etc.) and any text over photos: add overlay `linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)` so white/gold-light text is readable.
- Alternate home page sections between cream and sand backgrounds for clear separation.
- All text must meet WCAG AA contrast (4.5:1 body, 3:1 large text). Check and fix any failures.

## 4. Finish
Run the dev server, check home, category, product, bridal and silver pages on desktop and mobile width, fix anything that looks off, and confirm there are no console errors. List the files you changed.
