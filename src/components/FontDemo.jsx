"use client";

/**
 * FontDemo Component
 * 
 * A showcase component to demonstrate all available Helvetica Now Display font weights.
 * This is useful for testing and visualizing the different font weights in your application.
 * 
 * Usage:
 * import FontDemo from '@/components/FontDemo';
 * 
 * <FontDemo />
 */

export default function FontDemo() {
  const fontWeights = [
    { weight: 100, name: "Hairline", className: "font-hairline", color: "text-gray-400" },
    { weight: 200, name: "Thin", className: "font-extralight", color: "text-gray-500" },
    { weight: 250, name: "Extra Light", className: "font-extralight-250", color: "text-gray-600" },
    { weight: 300, name: "Light", className: "font-light", color: "text-gray-700" },
    { weight: 400, name: "Regular", className: "font-normal", color: "text-gray-800" },
    { weight: 500, name: "Medium", className: "font-medium", color: "text-gray-900" },
    { weight: 700, name: "Bold", className: "font-bold", color: "text-black" },
    { weight: 800, name: "Extra Bold", className: "font-extrabold", color: "text-black" },
    { weight: 900, name: "Black", className: "font-black", color: "text-black" },
    { weight: 950, name: "Extra Black", className: "font-extrablack", color: "text-black" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="font-bold text-4xl mb-2">Helvetica Now Display</h1>
        <p className="font-light text-gray-600">Font Weight Showcase</p>
      </div>

      {/* Font Weights Grid */}
      <div className="space-y-8">
        {fontWeights.map(({ weight, name, className, color }) => (
          <div key={weight} className="border-b pb-6 last:border-b-0">
            {/* Weight Info */}
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-mono text-sm text-gray-500 min-w-[60px]">
                {weight}
              </span>
              <span className="font-medium text-sm text-gray-700 min-w-[120px]">
                {name}
              </span>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                {className}
              </code>
            </div>

            {/* Sample Text */}
            <div className="space-y-2">
              {/* Large Size */}
              <p className={`${className} text-4xl ${color}`}>
                The quick brown fox jumps over the lazy dog
              </p>

              {/* Medium Size */}
              <p className={`${className} text-2xl ${color}`}>
                The quick brown fox jumps over the lazy dog
              </p>

              {/* Small Size */}
              <p className={`${className} text-base ${color}`}>
                The quick brown fox jumps over the lazy dog
              </p>

              {/* Italic Variant */}
              <p className={`${className} italic text-base text-gray-500`}>
                The quick brown fox jumps over the lazy dog (Italic)
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Usage Examples */}
      <div className="mt-16 p-8 bg-gray-50 rounded-lg">
        <h2 className="font-bold text-2xl mb-6">Usage Examples</h2>
        
        <div className="space-y-6">
          {/* Hero Example */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-sm text-gray-500 mb-3">Hero Section</h3>
            <h1 className="font-black text-5xl mb-2">Welcome to Nest Nepal</h1>
            <p className="font-light text-xl text-gray-600">
              Premium hosting solutions for your business
            </p>
          </div>

          {/* Card Example */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-sm text-gray-500 mb-3">Feature Card</h3>
            <h2 className="font-bold text-2xl mb-2">Cloud Hosting</h2>
            <p className="font-normal text-base text-gray-700 mb-3">
              Get the best performance with our cloud infrastructure
            </p>
            <button className="font-medium text-sm text-blue-600 hover:text-blue-700">
              Learn More →
            </button>
          </div>

          {/* Pricing Example */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-sm text-gray-500 mb-3">Pricing</h3>
            <p className="font-light text-sm text-gray-600">Starting at</p>
            <h3 className="font-extrabold text-6xl my-2">$9.99</h3>
            <p className="font-medium text-base">/month</p>
          </div>

          {/* Typography Scale */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-sm text-gray-500 mb-3">Typography Scale</h3>
            <div className="space-y-2">
              <p className="font-hairline text-sm">Hairline (100) - Delicate UI elements</p>
              <p className="font-light text-sm">Light (300) - Body text, captions</p>
              <p className="font-normal text-sm">Regular (400) - Default body text</p>
              <p className="font-medium text-sm">Medium (500) - Subheadings, emphasis</p>
              <p className="font-bold text-sm">Bold (700) - Headings, strong emphasis</p>
              <p className="font-black text-sm">Black (900) - Hero text, major headings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Code Examples */}
      <div className="mt-8 p-8 bg-gray-900 text-gray-100 rounded-lg">
        <h2 className="font-bold text-2xl mb-6">Code Examples</h2>
        <pre className="text-sm overflow-x-auto">
          <code>{`// Using Tailwind classes
<h1 className="font-black text-5xl">Bold Heading</h1>
<p className="font-light text-base">Light text</p>

// Using inline styles
<p style={{ fontWeight: 250 }}>Extra Light</p>
<p style={{ fontWeight: 950 }}>Extra Black</p>

// Using custom classes
<p className="font-hairline">Hairline text</p>
<p className="font-extralight-250">Extra Light text</p>
<p className="font-extrablack">Extra Black text</p>`}</code>
        </pre>
      </div>
    </div>
  );
}
