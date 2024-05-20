import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

const NavItemReverse = ({
  href,
  menuName,
  menuDesc,
  handleNavbarContentState,
  children,
}) => {
  return (
    <Link href={href} onClick={() => handleNavbarContentState("child")}>
      <button
        type="button"
        class={
          "mr-2 inline-flex w-[90%] h-fit items-start rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400 " +
          poppinsfont
        }
      >
        <div
          type="button"
          class="mr-4 inline-flex items-center rounded-lg text-sm font-medium text-white pt-1"
        >
          {children}
        </div>
        <div className="flex flex-col items-start justify-start gap-[2px]">
          <div class="text-left">{menuName}</div>
          <div class="text-left text-[12px] text-gray-500">{menuDesc}</div>
        </div>
      </button>
    </Link>
  );
};

export default NavItemReverse;
