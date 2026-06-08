"use client"
import HoverButton from "../../components/ui/HoverButton";

// Usage Examples
export default function HoverButtonExamples() {
  return (
    <div className="flex gap-4 p-8">
      {/* Primary variant */}
      <HoverButton variant="primary" onClick={() => console.log('Primary clicked')}>
        View Plans
      </HoverButton>

      {/* Outline variant */}
      <HoverButton variant="outline" onClick={() => console.log('Outline clicked')}>
        View Plans
      </HoverButton>

      {/* With custom className */}
      <HoverButton variant="primary" >
        Get Started
      </HoverButton>

      {/* Disabled state */}
      <HoverButton variant="primary" disabled>
        Disabled
      </HoverButton>

      {/* With different content */}
      <HoverButton variant="outline" className="">
        Learn More
      </HoverButton>
    </div>
  );
}
