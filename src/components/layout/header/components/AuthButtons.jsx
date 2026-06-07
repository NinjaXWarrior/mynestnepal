import React from "react";
import Link from "next/link";

const AuthButtons = React.memo(({ 
  desktopNavTextClassName,
  desktopNavHoverClassName,
  currentButtonBg
}) => {
  return (
    <div className="hidden lg:flex justify-between gap-8 items-center">
      <Link
        href="https://myaccount.nestwebhost.com/login"
        className={
          "font-medium text-[18px] leading-[24px] tracking-[0px] cursor-pointer " +
          desktopNavTextClassName +
          " " +
          desktopNavHoverClassName
        }
      >
        Login
      </Link>
      <Link href="https://myaccount.nestwebhost.com/register.php">
        <button 
          className={`px-[15px] py-[10px] text-[16px] 2xl:text-[18px] font-medium tracking-wider leading-[100%] ${currentButtonBg} rounded-[10px] w-fit text-white`}
        >
          Get Started
        </button>
      </Link>
    </div>
  );
});

AuthButtons.displayName = "AuthButtons";

export default AuthButtons;
