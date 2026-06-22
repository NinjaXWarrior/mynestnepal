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
    "px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base inline-block overflow-hidden relative rounded-md transition-colors duration-300 text-center hover:scale-105 transition-all duration-100 flex gap-2  font-medium";

  const variantStyles = {
    primary: 'bg-blue-600 text-white ',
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