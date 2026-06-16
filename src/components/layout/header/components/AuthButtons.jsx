import React from "react";
import Link from "next/link";
import HoverButton from "@/components/ui/HoverButton";
import Button from "@/components/reusables/Button";

const AuthButtons = React.memo(({ 
  desktopNavTextClassName,
  desktopNavHoverClassName,
  currentButtonBg,
  secondaryButtonBg
}) => {
  return (
    <div className="hidden lg:flex justify-between  items-center">
      <button
      variant="outline"
        href="https://myaccount.nestwebhost.com/login"
        className={
          "font-medium text-[16px] leading-6 hover:scale-110 transition-all duration-300 tracking-normal cursor-pointer  px-5 py-2.5 rounded-full! border-0! text-[#1D1D1D]! " +
          desktopNavTextClassName +
          " " +
          desktopNavHoverClassName + " " + secondaryButtonBg
        }
      >
        Login
      </button>
      <Link href="https://myaccount.nestwebhost.com/register.php">
        <HoverButton 
          className={`px-3.75 py-2.5 text-[16px]  font-medium tracking-wider  ${currentButtonBg} rounded-lg w-fit text-white`}
        >
          Get Started
        </HoverButton>
      </Link>
    </div>
  );
});

AuthButtons.displayName = "AuthButtons";

export default AuthButtons;
