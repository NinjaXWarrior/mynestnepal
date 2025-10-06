"use client";

import MobileNavReverse from "./MobileNavReverse";
import { useState } from "react";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import DesktopNavReverse from "./DesktopNavReverse";
import { useContext } from "react";
import { NavbarMenuContexts } from "@/context/NavbarMenuContext";

function HeaderReverse() {
  const [navbarContentState, setNavbarContentState] = useState(false);

  const [isActive, setIsActive] = useState(false);

  const handleClick = (event) => {
    setIsActive((current) => !current);
  };

  const { opened } = useContext(NavbarMenuContexts);

  useEffect(() => {
    const navBox = document.getElementById("nav-menu-content");
    const body = document.querySelector("body");

    if (navbarContentState) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [navbarContentState]);

  const pathname = usePathname();

  return (
    <div
      className={
        opened
          ? "w-full z-[999] py-6 bg-white text-black top-0 shadow-md header"
          : "w-full z-[999] py-6 bg-[#4465FE] text-white top-0 shadow-md header"
      }
    >
      <header className="container">
        <div className="flex items-center gap-4 sm:gap-12 mx-auto">
          <Link href="/">
            <img
              src={
                opened
                  ? "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/4c2f68d4-02fc-4d38-3a34-e48555ecbb00/public"
                  : "/images/optimized/other/nest-white-small.png"
              }
              width="50px"
              alt="Nest Nepal Logo sm"
              className="sm:hidden cursor-pointer"
            />
            <Image
              src={
                opened
                  ? "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
                  : "/images/optimized/other/nest-white.png"
              }
              alt="Nest Nepal Logo"
              width={191}
              height={25}
              className="hidden sm:block cursor-pointer"
            />
          </Link>

          <svg
            onClick={handleClick}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-8 h-8 lg:hidden mr-auto"
            id="nav-open-btn"
          >
            <path
              fillRule="evenodd"
              d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
              clipRule="evenodd"
            ></path>
          </svg>

          <MobileNavReverse isActive={isActive} handleClick={handleClick} />
          <DesktopNavReverse />
        </div>
      </header>
    </div>
  );
}

export default HeaderReverse;
