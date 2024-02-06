import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

const NavItemReverse = ({
  href,
  menuName,
  handleNavbarContentState,
  children,
}) => {
  return (
    <Link href={href} onClick={() => handleNavbarContentState("child")}>
      <button
        type="button"
        class={
          "mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] text-black hover:text-blue-400 " +
          poppinsfont
        }
      >
        <div
          type="button"
          class="mr-5 inline-flex items-center rounded-lg bg-[#D7E9FD] p-2.5 text-sm font-medium text-white"
        >
          {children}
        </div>
        <div class="text-left">{menuName}</div>
      </button>
    </Link>
  );
};

export default NavItemReverse;
