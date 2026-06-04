# Helvetica Now Display Font Usage Guide

## Overview
All Helvetica Now Display font weights (100-950) are properly configured and ready to use in your Next.js application.

## Available Font Weights

| Weight | Name | Usage |
|--------|------|-------|
| 100 | Hairline | Ultra-thin, decorative text |
| 200 | Thin | Very light text |
| 250 | Extra Light | Between thin and light |
| 300 | Light | Light body text |
| 400 | Regular | Normal body text (default) |
| 500 | Medium | Semi-bold headings |
| 700 | Bold | Bold headings and emphasis |
| 800 | Extra Bold | Very bold headings |
| 900 | Black | Heavy emphasis |
| 950 | Extra Black | Maximum emphasis |

## How to Use

### 1. Using with className (recommended)

The font is already applied globally via `layout.jsx`. You can use any font weight with Tailwind classes:

```jsx
// Hairline - 100
<h1 className="font-thin">Ultra Light Heading</h1>

// Thin - 200  
<p className="font-extralight">Very Light Text</p>

// Light - 300
<p className="font-light">Light Text</p>

// Regular - 400 (default)
<p className="font-normal">Normal Text</p>

// Medium - 500
<h2 className="font-medium">Medium Heading</h2>

// Bold - 700
<h1 className="font-bold">Bold Heading</h1>

// Extra Bold - 800
<h1 className="font-extrabold">Extra Bold Heading</h1>

// Black - 900
<h1 className="font-black">Black Heading</h1>
```

### 2. Using with inline styles

```jsx
<p style={{ fontWeight: 100 }}>Hairline</p>
<p style={{ fontWeight: 200 }}>Thin</p>
<p style={{ fontWeight: 250 }}>Extra Light</p>
<p style={{ fontWeight: 300 }}>Light</p>
<p style={{ fontWeight: 400 }}>Regular</p>
<p style={{ fontWeight: 500 }}>Medium</p>
<p style={{ fontWeight: 700 }}>Bold</p>
<p style={{ fontWeight: 800 }}>Extra Bold</p>
<p style={{ fontWeight: 900 }}>Black</p>
<p style={{ fontWeight: 950 }}>Extra Black</p>
```

### 3. Using Italic styles

```jsx
// Light Italic
<p className="font-light italic">Light Italic Text</p>

// Regular Italic
<em className="font-normal">Emphasized Regular Text</em>

// Bold Italic
<strong className="font-bold italic">Bold Italic Text</strong>
```

### 4. Using CSS Variable

The font is available as a CSS variable: `--font-helvetica`

```jsx
<div className="font-[var(--font-helvetica)]">
  Custom styled content
</div>
```

### 5. Custom Tailwind Configuration

If you need custom font weight values (like 250 or 950), add them to your `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      fontWeight: {
        'hairline': '100',
        'extralight': '250',
        'extrablack': '950',
      }
    }
  }
}
```

Then use them:

```jsx
<p className="font-hairline">Hairline Text</p>
<p className="font-extralight">Extra Light Text</p>
<p className="font-extrablack">Extra Black Text</p>
```

## Examples

### Hero Section
```jsx
<div className="text-center">
  <h1 className="font-black text-6xl">Welcome to Nest Nepal</h1>
  <p className="font-light text-xl mt-4">Your hosting solution</p>
</div>
```

### Card Component
```jsx
<div className="card">
  <h2 className="font-bold text-2xl mb-2">Premium Hosting</h2>
  <p className="font-normal text-base mb-4">
    Get the best performance for your website
  </p>
  <span className="font-medium text-sm">Learn More →</span>
</div>
```

### Pricing Table
```jsx
<div className="pricing">
  <p className="font-light text-sm">Starting at</p>
  <h3 className="font-extrabold text-5xl">$9.99</h3>
  <p className="font-medium text-base">/month</p>
</div>
```

## Performance Notes

- Only WOFF2 format is loaded for optimal performance
- Font display is set to "swap" to prevent invisible text during loading
- System fallback fonts ensure text is always readable
- The font is automatically optimized by Next.js

## Testing Different Weights

To see all weights in action, create a test page:

```jsx
export default function FontTest() {
  const weights = [
    { value: 100, name: 'Hairline' },
    { value: 200, name: 'Thin' },
    { value: 250, name: 'Extra Light' },
    { value: 300, name: 'Light' },
    { value: 400, name: 'Regular' },
    { value: 500, name: 'Medium' },
    { value: 700, name: 'Bold' },
    { value: 800, name: 'Extra Bold' },
    { value: 900, name: 'Black' },
    { value: 950, name: 'Extra Black' },
  ];

  return (
    <div className="p-8">
      <h1 className="font-bold text-3xl mb-8">Helvetica Now Display Weights</h1>
      {weights.map(({ value, name }) => (
        <div key={value} className="mb-4">
          <p style={{ fontWeight: value }} className="text-2xl">
            {name} ({value}) - The quick brown fox jumps over the lazy dog
          </p>
        </div>
      ))}
    </div>
  );
}
```
