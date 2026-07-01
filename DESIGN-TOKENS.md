# Avidas — Design Tokens

The single source of truth for every color, size, space, radius, and motion
value in Avidas. Built so the whole app re-skins from one place and stays
visually consistent — no hardcoded hex anywhere in component CSS.

- **Source of truth:** [`src/css/tokens.css`](src/css/tokens.css)
- **Portable mirror (for other DarkHearts apps):** [`src/data/tokens.json`](src/data/tokens.json)
- **Live, in-app reference:** open Avidas → **Design** tab (swatches, type, spacing, radius, elevation; click any token to copy `var(--name)`; switch themes live)

---

## The three layers

Tokens cascade through three tiers, in this order:

| Layer | What it is | Example | Rule |
|------|------------|---------|------|
| **1 · Primitives** | Raw house palette + global scales. Theme-independent. | `--green-880: #04110a`, `--space-8: 16px` | Never reference directly in a component. |
| **2 · Semantic** | Role tokens components actually consume. **These switch per theme.** | `--bg`, `--panel`, `--accent`, `--ink-dim` | This is the layer you reach for in CSS. |
| **3 · Component** | A few per-part knobs derived from semantic. | `--card-pad`, `--btn-radius`, `--rail-w` | Optional; use when a component needs its own dial. |

**When you write CSS:** reach for a **semantic** token. Never paste a raw hex/rgba.
**When you build a theme:** override **only semantic** tokens.

---

## How theming works

The active theme is an attribute on the root element:

```html
<html data-theme="forge">   <!-- forge | obsidian | crimson | daybreak -->
```

Each theme block in `tokens.css` sets the surface ramp, inks, and accent values.
Everything *derived* — tints, the glow, the signature gradient, shadows — is
defined **once** in terms of the active accent:

```css
--tint-accent: rgba(var(--accent-rgb), .14);   /* re-computes per theme */
--grad: linear-gradient(135deg, var(--accent), var(--accent-2));
```

Because `var()` inside a custom property is substituted at *use* time against
the element's cascaded variables, overriding `--accent-rgb` in a theme block
ripples through every tint and gradient automatically. Add a theme = define ~20
semantic values; the rest follows.

### Themes shipped

| Theme | Mood | Accents |
|-------|------|---------|
| **forge** (default) | emerald → ember on green-black | `#2fe6a0` / `#ff7a3c` |
| **obsidian** | sapphire → violet on blue-black | `#5b8cff` / `#9b6bff` |
| **crimson** | ruby → ember on warm near-black | `#ff3b62` / `#ff8a3c` |
| **daybreak** | deep forest ink on bone (restrained light) | `#0f8f63` / `#d4541c` |

The theme is persisted to `localStorage` (`avidas.theme`) and applied before
first paint in `main.js` (`initTheme()`).

---

## Adding a new theme

1. In `tokens.css`, copy the `:root[data-theme="obsidian"]{ … }` block and rename.
2. Set the **semantic** values only (surfaces, inks, `--accent*`, `--on-accent`,
   `--shadow-color`, the four `--border-*`). Leave layers 1 & 3 alone.
3. Set `--accent-rgb`, `--accent-2-rgb`, `--accent-3-rgb` to the matching R,G,B
   triplets so tints/glow derive correctly.
4. Register it in `js/core.js` → `THEMES` (id, name, two swatch hexes, desc).
5. Mirror it under `semantic.themes` in `tokens.json`.
6. It appears automatically in the **Design** tab switcher.

> House taste: deep, true-spectrum jewel tones on dark, cinematic — no bright,
> pastel, or "easter" colors. `daybreak` is the one light theme; keep it serious
> (bone + deep ink), not pastel.

---

## Token reference (semantic)

**Surfaces** `--bg` `--bg-2` `--panel` `--panel-2` `--well` `--console-bg` `--line` `--line-soft`
**Ink** `--ink` `--ink-dim` `--ink-faint` `--on-accent`
**Accents** `--accent` `--accent-deep` `--accent-2` `--accent-3` `--danger`
**Tints / glow** `--tint-accent-weak` `--tint-accent-soft` `--tint-accent` `--tint-accent-strong` `--tint-2-soft` `--tint-2` `--tint-3` `--glow-accent`
**Borders** `--border-warm` `--border-cool` `--border-gold` `--border-danger`
**Elevation** `--shadow-sm` `--shadow-md` `--shadow-glow` (`--shadow` = md)
**Signature** `--grad`
**Scales** `--space-1…20` · `--text-2xs…4xl` · `--r-2xs…circle` · `--t-fast/med/slow`

Legacy aliases (`--emerald`, `--emerald-deep`, `--ember`, `--gold`, `--radius`,
`--radius-sm`, `--font`, `--mono`) still resolve, so older CSS keeps working — but
new code should use the semantic names above.

---

## Known follow-ups

- A handful of whole-pixel font-sizes (`11px`, `12px`, `13px`, `15px`, `17px`,
  `20px`) and one-off layout widths remain inline pending a type-scale
  normalization pass. The scale tokens above are the standard going forward.
- `tokens.json` is currently hand-maintained alongside `tokens.css`. If it starts
  to drift, generate it from the CSS instead.
