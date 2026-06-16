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
    "px-6 py-3 inline-block overflow-hidden relative rounded-md transition-colors duration-300 text-center hover:scale-105 transition-all duration-100 flex gap-2 items-center";

  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border border-blue-600 ',
  };

  // Define combinedClasses so it can be used by both <a> and <button>
  const combinedClasses = cn(baseStyles, variantStyles[variant], "group", className);


  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default HoverButton;