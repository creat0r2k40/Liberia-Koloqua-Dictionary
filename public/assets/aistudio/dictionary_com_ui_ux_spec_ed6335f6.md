# Dictionary.com UI/UX Design System & Measurement Blueprint

> [!IMPORTANT]
> All values in this document represent **actual rendered measurements** (`getBoundingClientRect`) and **computed CSS custom properties** extracted live from `Dictionary.com` and its official CDN stylesheets (`common-dcom-*.css`, `tcom-homepage-*.css`).

---

## 1. CSS Design Tokens & Color Palette

### Primary & Brand Colors
- **Header Gradient Background:** `linear-gradient(85.8deg, #002670 0%, #0049d7 100%)`
- **Primary Accent / Brand Blue (`--common-cta-bg-color` / `--common-lk-color`):** `#0057ff`
- **Primary Hover (`--common-cta-bg-color-hover`):** `#0049d7`
- **Primary Active (`--common-cta-bg-color-active`):** `#003eb8`
- **Primary Disabled (`--common-cta-bg-color-disabled`):** `#7aa7ff`

### Surface & Neutral Colors
- **Page Background:** `#ffffff`
- **Light Blue Background / Card Fill (`--common-lk-chip-bg-color`):** `#ebf2ff`
- **Light Blue Hover (`--common-lk-chip-bg-color-hover`):** `#d6e4ff`
- **Popular Search Pill Light Background:** `#ffffff1f` (12% opacity white on blue hero)
- **Popular Search Pill Light Hover:** `#ffffff3d` (24% opacity white on blue hero)
- **Secondary / Gray Text (`--gray-text`):** `#000000a3` (rgba(0,0,0,0.64))
- **Dark Text / Body Color:** `#000000e0` (rgba(0,0,0,0.88))
- **Success Badge Background (`--wotd-current-badge-bg-color`):** `#f1f9f1`
- **Success Badge Text (`--wotd-current-badge-txt-color`):** `#4db251`

### Shadow Tokens & Radii
- **Search Suggestions Container Shadow (`--search-suggestions-container-shadow-color`):** `#0049d729` (`rgba(0, 73, 215, 0.16)`)
- **Card Shadow (`--wotd-current-card-shadow-color`):** `#528dff29` (`rgba(82, 141, 255, 0.16)`)
- **Search Bar Radius (`--search-border-radius`):** `16px` (Desktop) / `20px` (Default token)
- **Card Radius:** `16px` (Word Games, Hurdle Promo, Hero Articles)
- **Badge / Pill Radius:** `9999px` (Fully rounded pills)

---

## 2. Typography & Fonts

- **Font Family:** `Figtree, system-ui, -apple-system, sans-serif`
- **Loaded Weights:** `400` (Regular), `600` (Semi-Bold), `700` (Bold)
- **Base Body Rules:** `line-height: 1.5`, `-webkit-font-smoothing: antialiased`
- **Hero Title ("The Dictionary for the Real World"):** `font-size: 2.25rem (36px)`, `font-weight: 700`, `color: #ffffff`
- **Section Headings ("Daily Word Games", "Featured Articles", etc.):** `font-size: 1.5rem (24px)`, `font-weight: 700`, `line-height: 1.75rem`

---

## 3. Responsive Breakpoints

| Breakpoint Variable | CSS Query | Behavior / Adaptation |
| :--- | :--- | :--- |
| **Mobile Default** | `< 768px` | Single-column layout, content width `327px` + `24px` margins |
| **Tablet** | `width >= 768px` | Search button becomes `display: flex`, search padding adjusts |
| **Desktop Small** | `width >= 1024px` | Content grid expands, 3-column games, side-by-side article cards |
| **Desktop Large** | `width >= 1280px` | Main content column maxes at `672px` with right ad sidebar |

---

## 4. Rendered Layout & Component Measurements

### Header & Navigation

| Property | Desktop (1440×900) | Mobile (390×844) |
| :--- | :--- | :--- |
| **Header Height (`--wrapper-site-hdr-height`)** | `64px` | `64px` |
| **Position / Scroll Behavior** | Static (scrolls off-screen) | Static (scrolls off-screen) |
| **Hamburger Menu Button (`e1`)** | `24px × 64px` (`x: 24, y: 0`) | `24px × 64px` (`x: 24, y: 0`) |
| **Dictionary.com Logo (`e2`)** | `178.5px × 24px` (`y: 20`) | `178.5px × 24px` (`x: 98.75, y: 20` - Centered) |
| **Thesaurus.com Toggle (`e3`)** | `23px × 24px` (`x: 673, y: 20`) | `23px × 24px` (`x: 328, y: 20` - Right aligned) |

### Search Hero Component

| Property | Desktop (1440×900) | Mobile (390×844) |
| :--- | :--- | :--- |
| **Search Input Box (`e4`)** | `656px × 56px` (`x: 24, y: 206`) | `311px × 56px` (`x: 24, y: 242`) |
| **Input Padding (`--search-input-padding`)**| `0 0 0 48px` (Icon left padding) | `0 0 0 40px` |
| **Search Button Display** | `flex` (Blue background `#0057ff`) | `none` (Magnifying glass inside input) |
| **Popular Searches Pills (`e5-e11`)** | Height `40px`, horizontal row | Height `40px`, wraps into 2-3 rows (`gap: 12px`) |
| **Word of the Year Banner (`e12`)** | `285.25px × 40px` (`x: 217.37, y: 387`)| `285.25px × 40px` (`x: 44.87, y: 423`) |

---

## 5. Homepage Core Sections

### 1. Word of the Day (WOTD)
- **Desktop (1440×900):** Headword link `67.8px × 34px`, Audio button `24px × 24px`, CTA Button `264px × 48px` ("Get the Word of the Day").
- **Mobile (390×844):** Video card preview `327px × 183px` (`16:9` ratio), CTA Button `264px × 48px` centered at `x: 55.46px`.

### 2. Daily Word Games
- **Desktop (1440×900):** **3-column horizontal grid** (`213.33px × 155.34px` per card, `16px` gap).
- **Mobile (390×844):** **2-column wrapped grid** (`155.5px × 123px` per card, `16px` gap).

### 3. Featured Articles
- **Desktop (1440×900):** Hero article `672px × 374.88px` + 3 stacked horizontal cards (`672px × 148px`).
- **Mobile (390×844):** Single column stack: Hero article `327px × 379.7px` + List cards `327px × 176px/204px`.

### 4. Trending Words & Cultural Section
- **Desktop (1440×900):** 4 full-width row cards (`672px × 84px`, `16px` gap). Links route to `/culture/translations/`, `/culture/slang/`, `/culture/pop-culture/`.
- **Mobile (390×844):** 4 full-width row cards (`327px × 84px/104px`, `16px` gap).

### 5. Today's Featured Game (Hurdle Promo)
- **Desktop (1440×900):** `672px × 788px` container (`border-radius: 16px`, `padding: 24px`, `#ebf2ff` background). Circular icon `64px × 64px`. Play Now button `116.65px × 40px`.
- **Mobile (390×844):** `327px × 529.25px` container (`border-radius: 16px`, `padding: 24px`). Play Now button centered at `x: 129.17px`.

### 6. Footer
- **Desktop (1440×900):** Centered logo `179px × 24px`, horizontal link categories.
- **Mobile (390×844):** Centered logo `179px × 24px` at `x: 98px`, stacked link rows, social icons `20px × 20px`.


---

## 6. Word Entry / Definition Page (`/browse/{word}`)

### Compact Header & Search Bar (Entry Page)

| Property | Desktop (1440×900) | Mobile (390×844) |
| :--- | :--- | :--- |
| **Header Height** | `64px` (`background: #0057ff`) | `64px` (`background: #0057ff`) |
| **Logo** | `22px × 24px` (compact "D" icon) | `22px × 24px` (`x: 62, y: 20`) |
| **Search Bar** | `539px × 40px` (`border-radius: 20px`) | `212px × 40px` (`x: 98, y: 12`, `border-radius: 20px`) |
| **Search Input Padding** | `0 0 0 40px` (`font-size: 16px`, `#000000a3`) | `0 0 0 40px` |
| **Active Search Overlay** | Expands to `64px` height, `border-radius: 0`, circular `32px × 32px` submit arrow | Expands to full width |
| **Top Nav Links** | `Featured`, `Games`, `Cultural`, `Writing tips` (`font-weight: 600`, `#fff`) | Collapsed into `24px × 24px` hamburger menu |

### Page Grid & Columns

- **Desktop (`>= 1280px`):** Total `.box-content` max-width `1232px` centered (`margin: 0 auto`):
  - **Primary Column (`.box-content-primary`):** `900px` wide
  - **Secondary Rail (`.box-content-secondary`):** `300px` wide
  - **Column Gap:** `32px`
- **Mobile (`390px`):** Single column `327px` wide (`24px` horizontal padding); secondary rail hidden (`display: none`).

### Headword Hero Card (`.box-headword-audio-pronunciation`)

| Property | Desktop (1440×900) | Mobile (390×844) |
| :--- | :--- | :--- |
| **Card Dimensions** | `900px × 156px` | `327px × 156px` |
| **Background & Shadow** | `#ffffff`, `box-shadow: 0 4px 16px #0049d729` | `#ffffff`, `box-shadow: 0 4px 16px #0049d729` |
| **Border Radius** | `24px` (`>=1280px`), `16px` (`<1280px`) | `16px` |
| **Padding & Bottom Margin** | `padding: 24px`, `margin-bottom: 32px` | `padding: 20px`, `margin-bottom: 24px` |
| **Headword (`h1.hdr-headword`)** | `40px` (`2.5em`, `line-height: 48px`, `font-weight: 600`, `#000000e0`) | `28px` (`1.75em`, `line-height: 36px`, `font-weight: 600`) |
| **Phonetic / IPA** | Phonetic `18px` (`#000000e0`), IPA `16px` (`#000000a3`) | Phonetic `16px`, IPA `14px` |
| **Audio Button** | `24px × 24px` SVG mask (`#0057ff`, `:active` `#003eb8`) | `24px × 24px` |

### Sticky Secondary Navigation (`.box-entry-group-nav`)

- **Behavior:** `position: sticky; top: 64px; z-index: 1109; background: #fff; height: 40px;`
- **Desktop Tabs:** `Definition`, `Other Word Forms`, `Etymology`, `Explanation`, `Lists`, `Examples`, `More v` (`height: 40px`, `border-radius: 8px`, `padding: 8px 12px`, `font-weight: 600`, active bg `#0000000a` / `#f1f4f9`) + right-aligned `Synonyms` link.
- **Mobile Adaptation:** Only `Definition` (`95.7px × 40px`), `More v` (dropdown with `border-radius: 16px`, `box-shadow: 0 4px 16px #0049d729`), and right-pinned `Synonyms` (`120px × 40px`).

### Definition List & Content Sections

- **Part of Speech (`h2.h2-entry-sec`):** `24px` (`1.5em`), `font-weight: 600`, `line-height: 32px`, `margin-bottom: 24px`.
- **Numbered Definitions (`.item-definition`):**
  - Left padding `1.75em`, `line-height: 24px`, `margin-bottom: 16px`, `#000000e0`.
  - Ordinal number (`::before`): `color: #0000007a`, `width: 2em`, `position: absolute; left: 0; top: 0.1em`.
  - **Example Quote (`.txt-example`):** `border-left: 4px solid #ececec; padding-left: 12px; margin-bottom: 12px; font-style: italic; line-height: 24px;`.
  - **Synonyms Row:** `display: flex; gap: 8px; margin-top: 12px;`, bold label + `#0057ff` links.
  - **Section Divider:** `border-bottom: 1px solid #0000001f`, `padding-bottom` & `margin-bottom`: `32px` (Desktop) / `24px` (Mobile).
- **Origin / History (`.sec-history-origin`):** `h3` `20px` (`font-weight: 600`, `line-height: 28px`), body `line-height: 24px`, `margin-bottom: 20px`.
- **Related Words / Tags (`.list-related-word`):** Flex-wrap `gap: 8px`, chips with `background: #fff; border: 1px solid #0000001f; border-radius: 8px; padding: 8px 12px; font-weight: 600;`.
- **Vocabulary Lists Cards:** `border: 1px solid #d6e4ff; border-radius: 16px; padding: 16px;` (`border-color: #7aa7ff` on hover), `16px` vertical gap.
