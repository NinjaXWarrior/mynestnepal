"use client"
import { cn } from "@/lib/utils"; // Import your utility helper

const HoverButton = ({
  variant = 'primary',
  children,
  className = "",
  href, // 1. Accept an href prop
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 inline-block overflow-hidden relative rounded-md transition-colors duration-300 text-center";

  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50',
  };

  // Define combinedClasses so it can be used by both <a> and <button>
  const combinedClasses = cn(baseStyles, variantStyles[variant], "group", className);

  // Define innerContent to keep your exact animation layout intact
  const innerContent = (
    <button>
      {/* Hidden text for layout */}
      <span className="text-transparent block">{children}</span>
      
      {/* Text layer sliding out */}
      <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-nowrap group-hover:rotate-15 group-hover:translate-y-1 group-hover:translate-x-[150%] transition-all duration-300">
        {children}
      </span>

      {/* Bottom-left text that slides to center on hover */}
      <span className="absolute -left-[100%] top-[80%] group-hover:top-1/2 group-hover:left-1/2 transform text-nowrap group-hover:rotate-0 group-hover:-translate-y-1/2 group-hover:-translate-x-1/2 transition-all duration-300 -rotate-45 -translate-y-1 -translate-x-15">
        {children}
      </span>
    </button>
  );
      
  // 3. Conditional rendering: If href is provided, render <a>, else <button>
  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type="button" className={combinedClasses} {...props}>
      {innerContent}
    </button>
  );
};

export default HoverButton;