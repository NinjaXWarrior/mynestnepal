# Helvetica Now Display - Quick Reference

## Tailwind Font Weight Classes

```jsx
font-hairline          // 100 - Ultra thin
font-extralight        // 200 - Thin
font-extralight-250    // 250 - Extra Light (custom)
font-light             // 300 - Light
font-normal            // 400 - Regular (default)
font-medium            // 500 - Medium
font-semibold          // 600 - Semi Bold (uses 700)
font-bold              // 700 - Bold
font-extrabold         // 800 - Extra Bold
font-black             // 900 - Black
font-extrablack        // 950 - Extra Black (custom)
```

## Common Use Cases

```jsx
// Hero Sections
<h1 className="font-black text-6xl">Main Hero Title</h1>
<h1 className="font-extrablack text-7xl">Ultra Bold Hero</h1>

// Headings
<h1 className="font-bold text-5xl">H1 Heading</h1>
<h2 className="font-bold text-4xl">H2 Heading</h2>
<h3 className="font-medium text-3xl">H3 Heading</h3>

// Body Text
<p className="font-normal text-base">Regular paragraph</p>
<p className="font-light text-base">Light body text</p>

// Captions & Labels
<span className="font-light text-sm">Caption text</span>
<span className="font-medium text-xs">Label text</span>

// Buttons
<button className="font-medium text-base">Primary Button</button>
<button className="font-bold text-sm">Bold CTA</button>

// Pricing
<span className="font-light text-sm">Starting at</span>
<span className="font-extrabold text-6xl">$9.99</span>
<span className="font-medium text-base">/month</span>

// Italic Variants
<em className="font-light italic">Light italic emphasis</em>
<strong className="font-bold italic">Bold italic strong</strong>
```

## Inline Styles (for custom weights)

```jsx
<p style={{ fontWeight: 100 }}>Hairline</p>
<p style={{ fontWeight: 250 }}>Extra Light</p>
<p style={{ fontWeight: 950 }}>Extra Black</p>
```

## CSS Variable

```jsx
<div className="font-[var(--font-helvetica)]">Uses Helvetica</div>
```

## Design Hierarchy Suggestion

- **100-200**: Decorative, large display text only
- **300**: Secondary body text, captions
- **400**: Primary body text (default)
- **500**: Subheadings, navigation, labels
- **700**: Section headings, emphasis
- **800-900**: Hero titles, major headings
- **950**: Maximum impact, use sparingly

## File Location

📂 Font configuration: `/src/components/font/helvetica.js`
📂 Font files: `/public/fonts/*.woff2`
📂 Global styles: `/src/app/globals.css`
📂 Layout (applied): `/src/app/layout.jsx`
