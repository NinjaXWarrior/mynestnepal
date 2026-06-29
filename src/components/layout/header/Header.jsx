"use client";

import MobileNav from "./MobileNav";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import DesktopNav from "./DesktopNav";

function Header({ desktopNavTextClassName, desktopNavHoverClassName }) {
  const [isActive, setIsActive] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = () => {
    setIsActive((current) => !current);
  };

  const pathname = usePathname();

  const navbarIconMap = {

    "/zoho-partner-in-nepal/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 190,
      height: 195,
    },

    "/zoho/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 190,
      height: 195,
    },
    "/zoho-mail/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 190,
      height: 195,
    },
    "/zoho-crm/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 190,
      height: 195,
    },
    "/zoho-bigin/": {
      src: "/images/optimized/header/zoho-white.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 190,
      height: 195,
    },
    "/microsoft-office-365/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-office-ltsc/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-copilot-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 200,
    },
    "/microsoft-azure/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-power-bi-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-defender-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/g-suite/": {
      src: "/images/optimized/header/gcc.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/google-cloud/": {
      src: "/images/optimized/header/gcc.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/zoom/": {
      src: "/images/optimized/header/zoom.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/zoom-partner-in-nepal/": {
      src: "/images/optimized/header/zoom-white.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/nord-vpn-partner-in-nepal/": {
      src: "/images/optimized/header/nord-vpn-white.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/nord-vpn-in-nepal/": {
      src: "/images/optimized/header/nord-vpn-white.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/microsoft-partner-in-nepal/": {
      src: "/images/optimized/header/microsoft-partner.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/aws-partner-in-nepal/": {
      src: "/images/optimized/header/aws-partner.png",
      alt: "Google Workspace with nest nepal",
      width: 190,
      height: 195,
    },
    "/adobe/": {
      src: "/images/optimized/header/adobe.png",
      alt: "Google Workspace with nest nepal",
      width: 152,
      height: 152,
    },
    "/visual-studio/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/business/": {
      src: "/images/optimized/header/nestnepal-white.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    default: {
      src: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462595/Nest-Nepal-Title-dark-1080x216_1_1_rw3gzb.png",
      alt: "Nest Nepal Logo",
      width: 191,
      height: 25,
    },
  };

  const isNordVPNPage = pathname ===
    "/nord-vpn-partner-in-nepal/" ||
    pathname === "/nord-vpn-in-nepal/" ||
    pathname === "/zoho-bigin/" ||
    pathname === "/zoom/" ||
    pathname === "/zoom-partner-in-nepal/";
  return (
    <div className="w-full relative z-45! py-3 header">
      <header className="container">
        <div className="flex items-center  justify-between  gap-4 sm:gap-12 mx-auto">
          <Link href="/" className="shrink-0">
            <Image
              src={
                isNordVPNPage
                  ? "/revamp/logo.png"
                  : "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782734327/nestNepallogodark_1_dniimm.png"
              }
              width={50}
              height={22}
              alt="Nest Nepal Logo"
              title="Nest Nepal — Web Hosting in Nepal"
              aria-label="Nest Nepal Logo"
              className="lg:hidden cursor-pointer"
              priority
            />
            {navbarIconMap[pathname] ? (
              <Image
                src={navbarIconMap[pathname].src}
                alt={navbarIconMap[pathname].alt}
                title={navbarIconMap[pathname].alt}
                aria-label={navbarIconMap[pathname].alt}
                width={navbarIconMap[pathname].width}
                height={navbarIconMap[pathname].height}
                className="hidden lg:block cursor-pointer"
              />
            ) : (
              <Image
                src={
                  isMenuOpen
                    ? "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462567/Nest-Nepal-Title-dark-1080x216_1_rlripi.png"
                    : navbarIconMap.default.src
                }
                alt={navbarIconMap.default.alt}
                title={navbarIconMap.default.alt}
                aria-label={navbarIconMap.default.alt}
                width={navbarIconMap.default.width}
                height={navbarIconMap.default.height}
                className="hidden lg:block cursor-pointer"
              />
            )}
          </Link>


          <MobileNav isActive={isActive} handleClick={handleClick} />
          <DesktopNav
            desktopNavTextClassName={desktopNavTextClassName}
            desktopNavHoverClassName={desktopNavHoverClassName}
            onMenuOpenChange={setIsMenuOpen}
          />

          <div className="block lg:hidden">
            <svg
              onClick={handleClick}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-8 h-8 lg:hidden ml-auto! cursor-pointer ${isNordVPNPage ? "text-white" : ""}`}
              id="nav-open-btn"
            >
              <path
                fillRule="evenodd"
                d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        </div>


      </header>
    </div>
  );
}

export default Header;
