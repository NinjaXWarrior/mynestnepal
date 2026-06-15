import { poppinsfont } from "@/components/font/poppins";
import MenuItem from "@/components/reusables/header/MenuItem";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function MobileNav({ ref, children, isActive, handleClick }) {
  const [isDomainActive, setIsDomainActive] = useState(false);

  const handleDomainClick = (event) => {
    setIsDomainActive((current) => !current);
  };

  const [isHostingActive, setIsHostingActive] = useState(false);

  const handleHostingClick = (event) => {
    setIsHostingActive((current) => !current);
  };

  const [isCloudActive, setIsCloudActive] = useState(false);

  const handleCloudClick = (event) => {
    setIsCloudActive((current) => !current);
  };

  return (
    <>
      {/* Overlay backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isActive ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleClick}
      />

      <nav
        className={`fixed top-0 left-0 h-full px-6 py-6 bg-linear-to-b from-white to-gray-50 text-xl font-medium w-full md:w-[420px] z-50 transition-all duration-300 ease-out shadow-2xl border-r border-gray-200 ${
          isActive ? "translate-x-0" : "-translate-x-full"
        }`}
        id="nav"
        ref={ref}
      >
        {/* Header with Logo and Close Button */}
        <div className="flex items-center justify-between mb-2 pb-6 border-b border-gray-200">
          <Link href="/" onClick={handleClick}>
            <Image
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
              width={140}
              height={30}
              alt="Nest Nepal Logo"
              className="cursor-pointer"
              priority
            />
          </Link>

          <button
            onClick={handleClick}
            className="p-2 rounded-full hover:bg-red-50 transition-colors duration-200 group"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6 text-gray-600 group-hover:text-red-600 transition-colors"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Menu Items */}
        <ul className="flex flex-col gap-3 text-[#242424] overflow-y-auto h-[calc(100vh-120px)] pr-2 custom-scrollbar">
          <li>
            <button
              className="flex items-center justify-between w-full py-3.5  font-medium text-base bg-white hover:bg-blue-50 hover:shadow-md transition-all duration-200 border-b border-gray-200 hover:border-blue-300 group"
              type="button"
              id="mobile-menu-opener"
              onClick={handleDomainClick}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="white"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                    />
                  </svg>
                </div>
                <span className="capitalize">Domains</span>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>

            {/* Domain Submenu */}
            <div
              className={`${
                isDomainActive ? "" : "hidden"
              } fixed top-0 left-0 h-full pt-6 px-6 pb-24 bg-white w-full md:w-[420px] z-50 overflow-y-auto animate-in slide-in-from-left`}
              id="menu"
            >
              <button
                onClick={handleDomainClick}
                className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-700 font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
                <span>Back</span>
              </button>

              <h2 className="text-2xl font-bold text-gray-800 mb-6">Domains</h2>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-blue-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-blue-50 border border-blue-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Registration & Lookup
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Search Your Domain"
                      menuDesc="Start Your Journey with a Unique and Memorable Web Address"
                      href="/domains"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/dom.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="WHOIS lookup"
                      menuDesc="Instantly Access Domain Ownership and Registration Details"
                      href="/whois"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/whois.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
                <p
                  className={cn(
                    "text-xs text-blue-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-blue-50 border border-blue-200 w-fit mt-6 uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Transfer & Migration
                </p>
                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Free Website Migration"
                      menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"
                      href="/migrate-to-nest-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/optimized/header/migrate.png"
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Transfer Your Domain"
                      menuDesc="Seamlessly Move to Enjoy Enhanced Features and Support"
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/optimized/header/transfer.png"
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li>
            <button
              className="flex items-center justify-between w-full  py-3.5  font-medium text-base bg-white hover:bg-green-50 hover:shadow-md transition-all duration-200 border-b border-gray-200 hover:border-green-300 group"
              type="button"
              id="mobile-menu-opener"
              onClick={handleHostingClick}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="white"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
                    />
                  </svg>
                </div>
                <span className="capitalize">Servers & Hosting</span>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>

            {/* Hosting Submenu */}
            <div
              className={`${
                isHostingActive ? "" : "hidden"
              } fixed top-0 left-0 h-full pt-6 px-6 pb-24 bg-white w-full md:w-[420px] z-50 overflow-y-auto animate-in slide-in-from-left`}
              id="menu"
            >
              <button
                onClick={handleHostingClick}
                className="flex items-center gap-2 mb-6 text-green-600 hover:text-green-700 font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
                <span>Back</span>
              </button>

              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Servers & Hosting
              </h2>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-green-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-green-50 border border-green-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Hosting Options
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Web Hosting"
                      menuDesc="Powerful Web Hosting: Fast, Secure, Always Supported"
                      href="/web-hosting"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/web.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Cloud Hosting"
                      menuDesc="Robust Cloud Hosting for Swift, Secure, Always Available Service"
                      href="/cloud-hosting"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/optimized/header/cloud.png"
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="WordPress Hosting"
                      menuDesc={
                        "Optimized WordPress Hosting for Fast, Secure, Reliable Service"
                      }
                      href="/wordpress-hosting-in-nepal"
                    >
                      <Image
                        src={"/images/optimized/header/wp.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="eCommerce Hosting"
                      menuDesc="Specialized eCommerce Hosting for Seamless, Safe Online Transactions"
                      href="/ecommerce-hosting-in-nepal"
                    >
                      <Image
                        src={"/images/optimized/header/ecom.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-green-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-green-50 border border-green-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Code Based
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Python Hosting"
                      menuDesc="Fast, Scalable, and Secure Solutions for Your Apps"
                      href="/python-hosting-in-nepal/"
                    >
                      <Image
                        src={"/images/optimized/header/python.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Node JS Hosting"
                      menuDesc="Robust, Scalable, and Secure for Dynamic Applications"
                      href="/nodejs-hosting-in-nepal/"
                    >
                      <Image
                        src={"/images/optimized/header/nodejs.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Tomcat Hosting"
                      menuDesc="Efficient, Reliable, and Smooth for Java Environments"
                      href="/tomcat-hosting-in-nepal/"
                    >
                      <Image
                        src={"/images/optimized/header/tomcat.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Django Hosting"
                      menuDesc="Tailored, High-Performance Environments for Rapid Development"
                      href="/python-hosting-in-nepal/"
                    >
                      <Image
                        src={"/images/optimized/header/django.svg"}
                        width={24}
                        height={24}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-green-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-green-50 border border-green-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  International VPS
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="International VPS Hosting"
                      menuDesc="Global Reach with Dependable Speed and Security"
                      href="/vps-hosting/"
                    >
                      <Image
                        src="/images/optimized/header/int.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-green-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-green-50 border border-green-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Nepal Based VPS
                </p>
                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal VPS Hosting"
                      menuDesc="Optimal Performance and Reliability for Local Businesses"
                      href="/nepal-based-vps-hosting/"
                    >
                      <Image
                        src={"/images/optimized/header/nep.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal Windows VPS Hosting"
                      menuDesc="Reliable, Scalable, and Secure Windows VPS Hosting Solutions"
                      href="/window-vps/"
                    >
                      <Image
                        src={"/images/optimized/header/nepwin.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-green-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-green-50 border border-green-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Business
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Reseller Hosting"
                      menuDesc="White-Labeled Solutions to Grow and Scale Your Business"
                      href="/reseller-hosting/"
                    >
                      <Image
                        src={"/images/optimized/header/ress.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Business 365 Hosting"
                      menuDesc="Empower Your Growth and Reach Your Target Audience Effectively"
                      href="/business/"
                    >
                      <Image
                        src={"/images/optimized/header/bs365.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li>
            <button
              className="flex items-center justify-between w-full  py-3.5  font-medium text-base bg-white hover:bg-purple-50 hover:shadow-md transition-all duration-200 border-b border-gray-200 hover:border-purple-300 group"
              type="button"
              id="mobile-menu-opener"
              onClick={handleCloudClick}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="white"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z"
                    />
                  </svg>
                </div>
                <span className="capitalize">Email & Cloud</span>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>

            {/* Email & Cloud Submenu */}
            <div
              className={`${
                isCloudActive ? "" : "hidden"
              } fixed top-0 left-0 h-full pt-6 px-6 pb-24 bg-white w-full md:w-[420px] z-50 overflow-y-auto animate-in slide-in-from-left`}
              id="menu"
            >
              <button
                onClick={handleCloudClick}
                className="flex items-center gap-2 mb-6 text-purple-600 hover:text-purple-700 font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
                <span>Back</span>
              </button>

              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Email & Cloud
              </h2>
              <div className="space-y-6">
                <p
                  className={cn(
                    "text-xs text-purple-600 font-semibold mb-3 px-4 py-2 rounded-lg bg-purple-50 border border-purple-200 w-fit uppercase tracking-wide",
                    poppinsfont
                  )}
                >
                  Google
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Workspace"
                      menuDesc="Streamlined solutions for efficient collaboration"
                      href="/g-suite"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/google.svg"}
                        width={28}
                        height={28}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Cloud Console"
                      menuDesc="Easily manage and scale your applications"
                      href="/google-cloud"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/googlec.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  VPN
                </p>
                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Nord VPN"
                      menuDesc="Encrypt and protect your online presence everywhere"
                      href="/nord-vpn-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/nord-vpn/himal.png"}
                        width={32}
                        height={32}
                        alt="Nord VPN"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Microsoft
                </p>
                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Office 365"
                      menuDesc="Boost productivity with cloud-based tools"
                      href="/microsoft-office-365"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/365.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Office LTSC 2024"
                      menuDesc="A stable, long-term solution for business efficiency"
                      href="/microsoft-office-ltsc"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/ltsc.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Copilot"
                      menuDesc="AI assistant for faster, smarter work in Microsoft 365."
                      href="/microsoft-copilot-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/copilot/copilotplan.png"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Power BI"
                      menuDesc="Unlock powerful data insights with Power BI"
                      href="/microsoft-power-bi-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/power-bi/begin-journey.png"}
                        width={32}
                        height={32}
                        alt="Power BI"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Azure"
                      menuDesc="Run smarter, faster, and more scalable workloads on Azure"
                      href="/microsoft-azure"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/microsoft-azure/azure.png"}
                        width={32}
                        height={32}
                        alt="Power BI"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Zoho
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho CRM"
                      menuDesc="Streamline sales and customer engagement with automation"
                      href="/zoho-crm"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zcrm.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Bigin by Zoho CRM"
                      menuDesc="Automate sales and boost customer engagement with Zoho Bigin"
                      href="/zoho-bigin"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zbigin.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>

                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Mail"
                      menuDesc="Secure and efficient email hosting for businesses"
                      href="/zoho-mail/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zmail.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Workplace"
                      menuDesc="Integrated tools for seamless team collaboration"
                      href="/zoho/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zws.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Others
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Amazon Web Services"
                      menuDesc="Harness power from cloud technology for any scale"
                      href="/aws"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/aws.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Adobe"
                      menuDesc="Bring your creative ideas to life with adobe creative cloud"
                      href="/adobe/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/acc.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoom"
                      menuDesc="Seamless video conferencing and collaboration"
                      href="/zoom/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zoom.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Defender"
                      menuDesc="Get 360 protection for your business with MS Defender"
                      href="/microsoft-defender-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/defender/shield.png"}
                        width={32}
                        height={32}
                        alt="Microsoft Defender"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default MobileNav;
