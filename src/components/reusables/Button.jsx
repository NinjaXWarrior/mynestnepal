import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import { dmsansfont } from "../font/dmsans";

const Button = ({
  href,
  onClick,
  variant = "default",
  children = "Check Plans",
  className = "",
  ariaLabel = "Navigate to section",
  ...props
}) => {
  const baseClasses = `text-base text-center font-medium py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap ${dmsansfont}`;

  const variants = {
    default: "",
    outline: "flex items-center justify-center gap-2 text-[#242424] sm:gap-4",
    empty: "",
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  const isButton = variant === "outline" || !href;

  if (isButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={combinedClasses}
        {...props}
      >
        {variant === "outline" ? (
          <>
            Get a quotation
            <MoveUpRight aria-hidden="true" size={14} />
          </>
        ) : (
          children
        )}
      </button>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={combinedClasses}
      {...props}
    >
      {children}
    </Link>
  );
};

export default Button;
