"use client";

import Image from "next/image";
import Timer from "./Timer";
import ContactButton from "../ui/Button";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white py-2">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-24">

        <div className="flex items-center justify-between ">
          {/* Logo */}
          <Link href="/ads/landing/google-workspace/" className="shrink-0">
            <Image
              src="/ads/logo.png"
              alt="Nest Nepal Logo"
              width={160}
              height={40}
              priority
              className="sm:w-[180px] md:w-[200px]"
            />
          </Link>

          {/* Timer (desktop only) */}
          <div className="hidden md:flex flex-1 justify-center">
            <Timer />
          </div>

          {/* Contact */}
          <div

            className="flex-shrink-0">
            <ContactButton size="mobilefriendly" variant="green" className="scale-[0.8]! sm:scale-[1]! " />
          </div>
        </div>

      </div>
    </header>
  );
}
