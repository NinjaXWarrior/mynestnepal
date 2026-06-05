import React from "react";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { cva } from "class-variance-authority";
import { dmsansfont } from "@/components/font/dmsans";

const buttonVariants = cva(
  `text-center font-medium rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap cursor-pointer ${dmsansfont}`,
  {
    variants: {
      variant: {
        default: "",
        outline:
          "flex items-center justify-center gap-2 border border-black text-[#242424] sm:gap-2",
        empty: "flex items-center justify-center gap-2 sm:gap-4",
        whiteoutline:
          "flex items-center justify-center gap-2 border border-white text-[#242424] sm:gap-4",
        whitebg: "bg-white text-black",
        blackbg: "bg-black text-white ",
        pricing: "flex items-center justify-center",
        comparisionpricing:
          "mt-5 text-center flex items-center justify-center w-full hover:bg-black hover:text-white rounded-lg text-black border-2",
      },
      size: {
        default: "py-3 px-4 text-base",
        sm: "py-2 px-4 text-[13px] leading-4 mt-2 ",
        md: "py-2 px-4 text-[13px] leading-4 ",
        lg: "py-2 px-6 text-base leading-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  (
    {
      href,
      onClick,
      variant = "default",
      size = "default",
      children,
      className = "",
      ariaLabel = "Navigate to section",
      ...props
    },
    ref
  ) => {
    const Comp = href ? Link : "button";
    const content =
      variant === "outline" ||
      variant === "whiteoutline" ||
      variant == "empty" ? (
        <>
          {children}
          <MoveUpRight aria-hidden="true" size={14} />
        </>
      ) : (
        children
      );

    return (
      <Comp
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      >
        {content}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export default Button;
export { buttonVariants };
