"use client";

import { poppinsfont } from "@/components/font/poppins";
import MenuBanner from "@/components/reusables/header/MenuBanner";
import { OfferContexts } from "@/context/OfferContext";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Router } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useRef } from "react";
import CommonLinks from "./CommonLinks";
import NavItem from "./NavItem";
import { montserratfont } from "@/components/font/montserrat";

const DesktopNav = () => {
  const [isDomainOpen, setIsDomainOpen] = React.useState(false);
  const [isHostingOpen, setIsHostingOpen] = React.useState(false);
  const [isCloudOpen, setIsCloudOpen] = React.useState(false);
  const [isContactOpen, setIsContactOpen] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [previousOrder, setPreviousOrder] = React.useState(0);
  const [currentOrder, setCurrentOrder] = React.useState(0);

  const buttonRef = useRef(false);

  const focusRef = useRef(null);

  const mainLinksRef = useRef(null);

  const sideLinksRef = useRef(null);

  const { offerBarHeight } = useContext(OfferContexts);

  const handleNavbarContentState = (item) => {
    if (!isDomainOpen && !isCloudOpen && !isHostingOpen && !isContactOpen) {
      buttonRef.current = true;
    }

    if (item === "domain") {
      setIsDomainOpen(!isDomainOpen);
      setVisible(true);
      if (isDomainOpen && setVisible) {
        buttonRef.current = false;
        setVisible(false);
      }
      setIsCloudOpen(false);
      setIsHostingOpen(false);
      setIsContactOpen(false);
    } else if (item === "hosting") {
      setIsHostingOpen(!isHostingOpen);
      setVisible(true);
      if (isHostingOpen && setVisible) {
        buttonRef.current = false;
        setVisible(false);
      }
      setIsCloudOpen(false);
      setIsDomainOpen(false);
      setIsContactOpen(false);
    } else if (item === "cloud") {
      setIsCloudOpen(!isCloudOpen);
      setVisible(true);
      if (isCloudOpen && setVisible) {
        buttonRef.current = false;
        setVisible(false);
      }
      setIsHostingOpen(false);
      setIsDomainOpen(false);
      setIsContactOpen(false);
    } else if (item === "contact") {
      setIsContactOpen(!isContactOpen);
      setVisible(true);
      if (isContactOpen && setVisible) {
        buttonRef.current = false;
        setVisible(false);
      }
      setIsCloudOpen(false);
      setIsHostingOpen(false);
      setIsDomainOpen(false);
    } else if (item === "child") {
      buttonRef.current = false;
      setVisible(false);
      setIsCloudOpen(false);
      setIsHostingOpen(false);
      setIsDomainOpen(false);
      setIsContactOpen(false);
    }
  };

  const handleOutsideClick = (e) => {
    if (
      mainLinksRef.current &&
      !mainLinksRef.current.contains(e.target) &&
      sideLinksRef.current &&
      !sideLinksRef.current.contains(e.target) &&
      focusRef.current &&
      !focusRef.current.contains(e.target)
    ) {
      buttonRef.current = false;
      setIsCloudOpen(false);
      setVisible(false);
      setIsDomainOpen(false);
      setIsHostingOpen(false);
      setIsContactOpen(false);
    }
  };

  useEffect(() => {
    const body = document.querySelector("body");

    if (isCloudOpen || isDomainOpen || isHostingOpen || isContactOpen) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [isCloudOpen, isDomainOpen, isHostingOpen, isContactOpen]);

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const updatePreviousOrder = () => {
    setPreviousOrder(currentOrder);
  };
  const vpn = () => {
    Router.push("/nord-vpn-in-nepal");
  };

  return (
    <div className="items-center justify-end lg:justify-between flex w-full">
      <div
        className="mr-auto hidden lg:flex max-w-max gap-7"
        ref={mainLinksRef}
      >
        <div
          className={
            "w-max font-[500] text-[#6b7280] cursor-pointer hover:text-black " +
            poppinsfont
          }
          onClick={() => {
            updatePreviousOrder();
            handleNavbarContentState("domain");
            setCurrentOrder(1);
          }}
        >
          Domains
        </div>
        <div
          className={
            "w-max font-[500] text-[#6b7280] cursor-pointer hover:text-black " +
            poppinsfont
          }
          onClick={() => {
            updatePreviousOrder();
            handleNavbarContentState("hosting");
            setCurrentOrder(2);
          }}
        >
          Servers & Hosting
        </div>
        <div
          className={
            "w-max font-[500] text-[#6b7280] cursor-pointer hover:text-black " +
            poppinsfont
          }
          onClick={() => {
            updatePreviousOrder();
            handleNavbarContentState("cloud");
            setCurrentOrder(3);
          }}
        >
          Email & Cloud
        </div>
        {/* <div className="relative">
          <Link
            className={
              "w-max font-[500] text-[#6b7280] cursor-pointer hover:text-black " +
              poppinsfont
            }
            href="/nord-vpn-in-nepal"
          >
            VPN
          </Link>
          <Link
            className={
              "absolute -top-2 sm:top-3 right-6 sm:-right-8 text-white bg-[#ff000d] font-[700] text-[10px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 sm:py-[3px] rounded-full animate-pulse shadow-lg z-[1] " +
              montserratfont
            }
            href="/nord-vpn-in-nepal"
          >
            New
          </Link>
        </div> */}
      </div>
      <div ref={focusRef}>
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ y: "-100vh" }}
              animate={{ y: 0 }}
              exit={{ y: "-100vh" }}
              transition={{ duration: 0.5, origin: 1 }}
              style={{ top: `${81 + offerBarHeight}px` }}
              className={
                "absolute border-t-[#dcdcdc] border-[0.75px] border-x-0 border-b-0 left-0 w-full h-auto py-5 bg-white z-10 overflow-hidden"
              }
            >
              {isDomainOpen && (
                <motion.div
                  key={"domain"}
                  initial={
                    buttonRef.current
                      ? previousOrder > 1
                        ? { x: "-100vw" }
                        : { x: "100vw" }
                      : { y: "-100vh" }
                  }
                  // initial={buttonRef.current ? { x: "100vw" } : { y: "-100vh" }}
                  animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                  // exit={buttonRef.current ? { x: "-100vw" } : { y: "-100vh" }}
                  transition={
                    buttonRef.current
                      ? { duration: 0.25, origin: 1 }
                      : { duration: 0.5, origin: 1 }
                  }
                >
                  <div className="grid grid-cols-4 container mx-auto w-full justify-between items-start">
                    <div>
                      <p
                        className={cn(
                          "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                          poppinsfont
                        )}
                      >
                        Registration & Lookup
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Search Your Domain"
                            menuDesc="Start Your Journey with a Unique and Memorable Web Address"
                            href="/domains"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/dom.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="WHOIS lookup"
                            menuDesc="Instantly Access Domain Ownership and Registration Details"
                            href="/whois"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/whois.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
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
                        Transfer & Migration
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Free Website Migration"
                            menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"
                            href="/migrate-to-nest-nepal"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src="/images/optimized/header/migrate.png"
                              width={32}
                              height={32}
                              alt="Web Hosting"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Transfer Your Domain"
                            menuDesc="Seamlessly Move to Enjoy Enhanced Features and Support"
                            href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src="/images/optimized/header/transfer.png"
                              width={32}
                              height={32}
                              alt="Web Hosting"
                            />
                          </NavItem>
                        </li>
                      </ul>
                    </div>

                    {/* <div></div> */}
                    <div></div>

                    <div className="space-y-4">
                      <MenuBanner
                        title="Choose a Best Name for your Business."
                        des="Register your Domain at Nepal's No.1 Domain Registrar & Get your Business online Today with our Web Hosting Plans."
                      >
                        <svg
                          width="128"
                          height="128"
                          viewBox="0 0 128 128"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clip-path="url(#clip0_225_4661)">
                            <path
                              d="M48.7344 95.3604C47.3203 95.3604 46.1738 96.25 46.1738 97.6641C46.1738 99.0781 47.3203 100.224 48.7344 100.224C50.1475 100.224 51.2939 99.0781 51.2939 97.6641C51.2939 96.25 50.1475 95.3604 48.7344 95.3604Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M48.7344 123.008C47.3203 123.008 46.1738 123.898 46.1738 125.312C46.1738 126.726 47.3203 127.872 48.7344 127.872C50.1475 127.872 51.2939 126.726 51.2939 125.312C51.2939 123.898 50.1475 123.008 48.7344 123.008Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M94.6797 47.876C93.7236 47.416 92.5762 47.8174 92.1172 48.7734C91.8906 49.2432 91.6504 49.7031 91.4023 50.1582H82.8271C83.9443 46.1035 84.5996 41.6924 84.7432 37.1201H95.1387C95.1055 37.6582 95.0615 38.1943 95.002 38.7256C94.9561 39.1406 94.9004 39.5625 94.8369 39.9785C94.6768 41.0273 95.3965 42.0068 96.4443 42.167C96.543 42.1816 96.6406 42.1895 96.7373 42.1895C97.6689 42.1895 98.4873 41.5088 98.6328 40.5586C98.7041 40.0908 98.7666 39.6172 98.8184 39.1523C98.9639 37.8486 99.0381 36.5186 99.0381 35.2002C99.0381 15.791 83.2471 0 63.8379 0C57.0801 0 50.5156 1.9209 44.8535 5.55371C39.3418 9.08984 34.9316 14.0723 32.0986 19.9619C31.6396 20.918 32.041 22.0645 32.9971 22.5244C33.2656 22.6533 33.5488 22.7148 33.8281 22.7148C34.543 22.7148 35.2285 22.3135 35.5596 21.626C35.7852 21.1572 36.0264 20.6973 36.2734 20.2422H44.8486C43.7314 24.2959 43.0771 28.708 42.9336 33.2803H32.5381C32.5703 32.7422 32.6143 32.2061 32.6738 31.6748C32.7207 31.2588 32.7764 30.8369 32.8398 30.4209C32.999 29.373 32.2793 28.3936 31.2314 28.2334C30.1826 28.0732 29.2031 28.793 29.0439 29.8418C28.9727 30.3076 28.9092 30.7812 28.8574 31.248C28.7119 32.5518 28.6377 33.8818 28.6377 35.2002C28.6377 54.6094 44.4287 70.4004 63.8379 70.4004C70.5957 70.4004 77.1602 68.4795 82.8223 64.8467C88.335 61.3096 92.7451 56.3281 95.5771 50.4385C96.0371 49.4824 95.6348 48.335 94.6797 47.876ZM78.8359 50.1582H65.7578V37.1201H80.8994C80.7461 41.7402 80.04 46.166 78.8359 50.1582ZM32.5381 37.1201H42.9336C43.0771 41.6924 43.7314 46.1035 44.8486 50.1582H36.2803C34.1455 46.2393 32.8242 41.8174 32.5381 37.1201ZM46.7764 37.1201H61.918V50.1582H48.8408C47.6357 46.166 46.9297 41.7402 46.7764 37.1201ZM61.918 53.998V66.3555C58.2607 65.5801 54.8154 62.6045 52.0576 57.7803C51.3809 56.5947 50.7666 55.3291 50.2119 53.998H61.918ZM65.7578 66.3555V53.998H77.4639C76.9102 55.3291 76.2949 56.5947 75.6182 57.7803C72.8613 62.6045 69.415 65.5811 65.7578 66.3555ZM61.918 4.04395V16.4023H50.2119C50.7666 15.0713 51.3809 13.8047 52.0576 12.6201C54.8154 7.79492 58.2607 4.81934 61.918 4.04395ZM65.7578 4.04395C69.415 4.81934 72.8613 7.79492 75.6182 12.6201C76.2949 13.8047 76.9102 15.0713 77.4639 16.4023H65.7578V4.04395ZM78.8359 20.2422C80.04 24.2344 80.7461 28.6602 80.8994 33.2803H65.7578V20.2422H78.8359ZM95.1377 33.2803H84.7432C84.5996 28.708 83.9453 24.2959 82.8271 20.2422H91.3945C93.5303 24.1611 94.8525 28.582 95.1377 33.2803ZM88.9238 16.4023H81.5859C80.832 14.377 79.9541 12.4678 78.9521 10.7148C77.9404 8.94434 76.7988 7.41406 75.5635 6.11621C80.9014 8.27637 85.5137 11.8623 88.9238 16.4023ZM38.748 16.4023C42.1318 11.9141 46.6631 8.42188 51.7998 6.27246C50.7207 7.53613 49.6953 9.01465 48.7236 10.7148C47.7217 12.4688 46.8447 14.377 46.0898 16.4023H38.748ZM48.8408 20.2422H61.918V33.2803H46.7764C46.9297 28.6602 47.6357 24.2344 48.8408 20.2422ZM38.752 53.998H46.0898C46.8447 56.0234 47.7217 57.9316 48.7236 59.6846C49.752 61.4834 50.876 63.0029 52.0791 64.2695C46.7559 62.1094 42.1553 58.5283 38.752 53.998ZM75.6357 64.2305C76.8242 62.9707 77.9355 61.4648 78.9521 59.6846C79.9541 57.9316 80.832 56.0234 81.5859 53.998H88.9277C85.4912 58.5566 80.8721 62.0889 75.6357 64.2305Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M67.4219 80.8967C66.3613 80.8967 65.502 81.7561 65.502 82.8166V89.553L58.3594 81.5383C57.8291 80.9436 56.9863 80.7385 56.2422 81.0217C55.498 81.3059 55.0059 82.0198 55.0059 82.8166V98.4319C55.0059 99.4924 55.8652 100.352 56.9258 100.352C57.9863 100.352 58.8457 99.4924 58.8457 98.4319V87.8557L65.502 95.3235V98.4319C65.502 99.4924 66.3613 100.352 67.4219 100.352C68.4824 100.352 69.3418 99.4924 69.3418 98.4319V82.8166C69.3418 81.7561 68.4824 80.8967 67.4219 80.8967Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M85.8535 84.7363C86.9141 84.7363 87.7744 83.877 87.7744 82.8164C87.7744 81.7559 86.9141 80.8965 85.8535 80.8965H75.3584C74.2979 80.8965 73.4385 81.7559 73.4385 82.8164V98.4316C73.4385 99.4922 74.2979 100.352 75.3584 100.352H85.8535C86.9141 100.352 87.7744 99.4922 87.7744 98.4316C87.7744 97.3711 86.9141 96.5117 85.8535 96.5117H77.2783V92.6719H80.7344C81.7949 92.6719 82.6543 91.8125 82.6543 90.752C82.6543 89.6914 81.7949 88.832 80.7344 88.832H77.2783V84.7363H85.8535Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M92.5098 80.8965C91.4492 80.8965 90.5898 81.7559 90.5898 82.8164C90.5898 83.877 91.4492 84.7363 92.5098 84.7363H95.9658V98.4316C95.9658 99.4922 96.8252 100.352 97.8857 100.352C98.9463 100.352 99.8057 99.4922 99.8057 98.4316V84.7363H103.006C104.066 84.7363 104.926 83.877 104.926 82.8164C104.926 81.7559 104.066 80.8965 103.006 80.8965H92.5098Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M40.542 108.288H24.6699C23.6094 108.288 22.75 109.147 22.75 110.208V126.08C22.75 127.141 23.6094 128 24.6699 128H40.542C41.6025 128 42.4619 127.141 42.4619 126.08V110.208C42.4619 109.147 41.6025 108.288 40.542 108.288ZM38.6221 124.16H26.5898V112.128H38.6221V124.16Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M64.8623 108.544H59.4863C57.0156 108.544 55.0059 110.554 55.0059 113.024V123.52C55.0059 125.99 57.0156 128 59.4863 128H64.8623C67.332 128 69.3418 125.99 69.3418 123.52V122.24C69.3418 121.18 68.4824 120.32 67.4219 120.32C66.3613 120.32 65.502 121.18 65.502 122.24V123.52C65.502 123.873 65.2148 124.16 64.8623 124.16H59.4863C59.1328 124.16 58.8457 123.873 58.8457 123.52V113.024C58.8457 112.671 59.1328 112.384 59.4863 112.384H64.8623C65.2148 112.384 65.502 112.671 65.502 113.024V114.304C65.502 115.364 66.3613 116.224 67.4219 116.224C68.4824 116.224 69.3418 115.364 69.3418 114.304V113.024C69.3418 110.554 67.332 108.544 64.8623 108.544Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M83.2939 108.544H77.918C75.4473 108.544 73.4385 110.554 73.4385 113.024V123.52C73.4385 125.99 75.4473 128 77.918 128H83.2939C85.7646 128 87.7744 125.99 87.7744 123.52V113.024C87.7744 110.554 85.7646 108.544 83.2939 108.544ZM83.9336 123.52C83.9336 123.873 83.6475 124.16 83.2939 124.16H77.918C77.5654 124.16 77.2783 123.873 77.2783 123.52V113.024C77.2783 112.671 77.5654 112.384 77.918 112.384H83.2939C83.6475 112.384 83.9336 112.671 83.9336 113.024V123.52Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M103.262 108.544C102.201 108.544 101.342 109.403 101.342 110.464V111.117L97.8857 114.079L94.4297 111.117V110.464C94.4297 109.403 93.5703 108.544 92.5098 108.544C91.4492 108.544 90.5898 109.403 90.5898 110.464V126.08C90.5898 127.141 91.4492 128 92.5098 128C93.5703 128 94.4297 127.141 94.4297 126.08V116.175L96.6367 118.065C96.9961 118.374 97.4414 118.528 97.8857 118.528C98.3311 118.528 98.7764 118.374 99.1357 118.065L101.342 116.175V126.08C101.342 127.141 102.201 128 103.262 128C104.322 128 105.182 127.141 105.182 126.08V110.464C105.182 109.403 104.322 108.544 103.262 108.544Z"
                              fill="#3166C2"
                            ></path>
                            <path
                              d="M45.2275 79.1543C44.4775 78.4043 43.2617 78.4043 42.5127 79.1543L40.7705 80.8965H24.6699C23.6094 80.8965 22.75 81.7559 22.75 82.8164V98.6885C22.75 99.748 23.6094 100.608 24.6699 100.608H40.542C41.6025 100.608 42.4619 99.748 42.4619 98.6885V84.6348L45.2275 81.8691C45.9775 81.1201 45.9775 79.9043 45.2275 79.1543ZM38.6221 96.7676H26.5898V84.7363H36.9307L32.6064 89.0605L30.8916 87.3467C30.1416 86.5967 28.9258 86.5967 28.1758 87.3467C27.4268 88.0967 27.4268 89.3115 28.1758 90.0615L31.248 93.1338C31.623 93.5088 32.1143 93.6963 32.6064 93.6963C33.0977 93.6963 33.5889 93.5088 33.9639 93.1338L38.6221 88.4756V96.7676Z"
                              fill="#3166C2"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_225_4661">
                              <rect
                                width="128"
                                height="128"
                                fill="white"
                              ></rect>
                            </clipPath>
                          </defs>
                        </svg>
                      </MenuBanner>
                    </div>
                  </div>
                </motion.div>
              )}
              {isHostingOpen && (
                <motion.div
                  key={"hosting"}
                  initial={
                    buttonRef.current
                      ? previousOrder >= 2
                        ? { x: "-100vw" }
                        : { x: "100vw" }
                      : { y: "-100vh" }
                  }
                  // initial={buttonRef.current ? { x: "100vw" } : { y: "-100vh" }}
                  animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                  // exit={buttonRef.current ? { x: "-100vw" } : { y: "-100vh" }}
                  transition={
                    buttonRef.current
                      ? { duration: 0.25, origin: 1 }
                      : { duration: 0.5, origin: 1 }
                  }
                >
                  <div className="grid grid-cols-4 container mx-auto justify-between items-start">
                    <div>
                      <p
                        className={cn(
                          "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                          poppinsfont
                        )}
                      >
                        Hosting Options
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Web Hosting"
                            menuDesc="Powerful Web Hosting: Fast, Secure, Always Supported"
                            href="/web-hosting"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/web.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Cloud Hosting"
                            menuDesc="Robust Cloud Hosting for Swift, Secure, Always Available Service"
                            href="/cloud-hosting"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src="/images/optimized/header/cloud.png"
                              width={32}
                              height={32}
                              alt="Web Hosting"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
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
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="eCommerce Hosting"
                            menuDesc="Specialized eCommerce Hosting for Seamless, Safe Online Transactions"
                            href="/ecommerce-hosting-in-nepal"
                          >
                            <Image
                              src={"/images/optimized/header/ecom.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        {/* <li className="text-sm menu-bold">
                          <Link
                            href="/hosting"
                            onClick={() => handleNavbarContentState("child")}
                          >
                            <button
                              type="button"
                              className="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                            >
                              <div
                                type="button"
                                className="mr-5 inline-flex items-center rounded-lg py-2.5 text-sm font-medium"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.5"
                                  stroke="currentColor"
                                  className="w-6 h-6"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    className="view-all-options"
                                  ></path>
                                </svg>
                              </div>
                              <div className="text-left">
                                <p>All Hosting Options</p>
                              </div>
                            </button>
                          </Link>
                        </li> */}
                      </ul>
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                          poppinsfont
                        )}
                      >
                        Code Based
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="Python Hosting"
                            menuDesc="Fast, Scalable, and Secure Solutions for Your Apps"
                            href="/python-hosting-in-nepal/"
                          >
                            <Image
                              src={"/images/optimized/header/python.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="Node JS Hosting"
                            menuDesc="Robust, Scalable, and Secure for Dynamic Applications"
                            href="/nodejs-hosting-in-nepal/"
                          >
                            <Image
                              src={"/images/optimized/header/nodejs.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="Tomcat Hosting"
                            menuDesc="Efficient, Reliable, and Smooth for Java Environments"
                            href="/tomcat-hosting-in-nepal/"
                          >
                            <Image
                              src={"/images/optimized/header/tomcat.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="Django Hosting"
                            menuDesc="Tailored, High-Performance Environments for Rapid Development"
                            href="/python-hosting-in-nepal/"
                          >
                            <Image
                              src={"/images/optimized/header/django.svg"}
                              width={24}
                              height={24}
                              alt="Google Workspace"
                            />
                          </NavItem>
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
                        International VPS
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
                            menuName="International VPS Hosting"
                            menuDesc="Global Reach with Dependable Speed and Security"
                            href="/vps-hosting/"
                          >
                            <Image
                              src="/images/optimized/header/int.png"
                              width={32}
                              height={32}
                              alt="Django Hosting"
                            />
                          </NavItem>
                        </li>
                      </ul>
                      <p
                        className={cn(
                          "text-[13px] text-[#5870E1] font-medium mt-4 mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                          poppinsfont
                        )}
                      >
                        Nepal Based VPS
                      </p>
                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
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
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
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
                          </NavItem>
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
                        Business
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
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
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            handleNavbarContentState={handleNavbarContentState}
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
                          </NavItem>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
              {isCloudOpen && (
                <motion.div
                  key={"cloud"}
                  initial={
                    buttonRef.current
                      ? previousOrder >= 3
                        ? { x: "-100vw" }
                        : { x: "100vw" }
                      : { y: "-100vh" }
                  }
                  // initial={buttonRef.current ? { x: "100vw" } : { y: "-100vh" }}
                  animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                  // exit={buttonRef.current ? { x: "-100vw" } : { y: "-100vh" }}
                  transition={
                    buttonRef.current
                      ? { duration: 0.25, origin: 1 }
                      : { duration: 0.5, origin: 1 }
                  }
                >
                  <div className="grid grid-cols-4 items-start container justify-between mx-auto">
                    <div className="w-4/4 col-span-1">
                      <p
                        className={cn(
                          "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                          poppinsfont
                        )}
                      >
                        Google
                      </p>

                      <ul className="space-y-2">
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Google Workspace"
                            menuDesc="Streamlined solutions for efficient collaboration"
                            href="/g-suite"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/google.svg"}
                              width={28}
                              height={28}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Google for Education"
                            menuDesc="Streamlined Google Workspace Solutions for Efficient Collaboration"
                            href="/g-suite"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/google.svg"}
                              width={28}
                              height={28}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Google Cloud Console"
                            menuDesc="Easily manage and scale your applications"
                            href="/google-cloud"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/googlec.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                      </ul>
                      <div className="w-4/4 col-span-1">
                        <p
                          className={cn(
                            "text-[13px] text-[#5870E1] font-medium mt-4 mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                            poppinsfont
                          )}
                        >
                          VPN
                        </p>
                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="Nord VPN"
                              menuDesc="Encrypt and protect your online presence everywhere"
                              href="/nord-vpn-in-nepal"
                            >
                              <Image
                                src={"/images/optimized/nord-vpn/himal.png"}
                                width={32}
                                height={32}
                                alt="Nord VPN"
                              />
                            </NavItem>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="w-4/4 col-span-1">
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
                          <NavItem
                            menuName="Microsoft Office 365"
                            menuDesc="Boost productivity with cloud-based tools"
                            href="/microsoft-office-365"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/365.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Office LTSC 2024"
                            menuDesc="A stable, long-term solution for business efficiency"
                            href="/microsoft-office-ltsc"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/ltsc.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Copilot"
                            menuDesc="AI assistant for faster, smarter work in Microsoft 365."
                            href="/microsoft-copilot-in-nepal"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/copilot/copilotplan.png"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Power BI"
                            menuDesc="Unlock powerful data insights with Power BI"
                            href="/microsoft-power-bi-in-nepal"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={
                                "/images/optimized/power-bi/begin-journey.png"
                              }
                              width={32}
                              height={32}
                              alt="Power BI"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Azure"
                            menuDesc="Run smarter, faster, and more scalable workloads on Azure"
                            href="/microsoft-azure"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={
                                "/images/optimized/microsoft-azure/azure.png"
                              }
                              width={32}
                              height={32}
                              alt="Azure"
                            />
                          </NavItem>
                        </li>

                        {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Windows"
                            menuDesc="Optimize Your Business with Zoho Mail Hosting"
                            href="/microsoft-windows"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/windows.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Azure"
                            menuDesc="Optimize Your Business with Zoho Mail Hosting"
                            href="/microsoft-azure"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/az.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Copilot"
                            menuDesc="Optimize Your Business with Zoho Mail Hosting"
                            href="/zoho-mail"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/cp.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                      </ul>
                    </div>
                    <div className="w-4/4 col-span-1">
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
                          <NavItem
                            menuName="Zoho CRM"
                            menuDesc="Streamline sales and customer engagement with automation"
                            href="/zoho-crm"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/zcrm.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Bigin by Zoho CRM"
                            menuDesc="Automate sales and boost customer engagement with Zoho Bigin"
                            href="/zoho-bigin"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/zbigin.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Zoho Bigin"
                            menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                            href="/google-cloud/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/zbigin.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Zoho Mail"
                            menuDesc="Secure and efficient email hosting for businesses"
                            href="/zoho-mail/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/zmail.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Zoho Workplace"
                            menuDesc="Integrated tools for seamless team collaboration"
                            href="/zoho/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/zws.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                      </ul>
                    </div>
                    <div className="w-4/4 col-span-1">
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
                          <NavItem
                            menuName="Amazon Web Services"
                            menuDesc="Harness power from cloud technology for any scale"
                            href="/aws"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/aws.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Adobe"
                            menuDesc="Bring your creative ideas to life with adobe creative cloud"
                            href="/adobe/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/acc.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Zoom"
                            menuDesc="Seamless video conferencing and collaboration"
                            href="/zoom/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/header/zoom.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li>
                        <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Microsoft Defender"
                            menuDesc="Get 360 protection for your business with MS Defender"
                            href="/microsoft-defender-in-nepal"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/optimized/defender/shield.png"}
                              width={32}
                              height={32}
                              alt="Microsoft Defender"
                            />
                          </NavItem>
                        </li>
                        {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Visual Studio"
                            menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                            href="/microsoft-visual-studio/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/vs.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
              {isContactOpen && (
                <motion.div
                  key={"contact"}
                  initial={
                    buttonRef.current
                      ? previousOrder > 4
                        ? { x: "-100vw" }
                        : { x: "100vw" }
                      : { y: "-100vh" }
                  }
                  // initial={buttonRef.current ? { x: "100vw" } : { y: "-100vh" }}
                  animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                  // exit={buttonRef.current ? { x: "-100vw" } : { y: "-100vh" }}
                  transition={
                    buttonRef.current
                      ? { duration: 0.25, origin: 1 }
                      : { duration: 0.5, origin: 1 }
                  }
                >
                  <div class="grid sm:grid-cols-2 gap-16 container mx-auto">
                    <div>
                      <p class="text-lg font-medium">Call Us</p>
                      <p class="mt-3 mb-4">
                        Call Our Award Winning Support 24/7
                      </p>

                      <ul class="space-y-2">
                        <li>
                          <Link
                            class="underline text-[#09757a]"
                            href="tel:+9779815111199"
                          >
                            +977-9815111199
                          </Link>
                        </li>
                        {/* <li>
                          <Link
                            class="underline text-[#09757a]"
                            href="tel:+977015917627"
                          >
                            +977-01-5917627
                          </Link>{" "}
                          (Sunday to Friday 8 AM to 5 PM NPT)
                        </li>
                        <li>
                          <Link
                            class="underline text-[#09757a]"
                            href="tel:+977015917927"
                          >
                            +977-01-5917927
                          </Link>{" "}
                          (Sunday to Friday 8 AM to 5 PM NPT)
                        </li> */}
                      </ul>
                    </div>
                    <div>
                      <p class="text-3xl font-medium mb-4">Chat Now</p>
                      <p>
                        Chat with our sales & support team for quick answers on
                        product features, pricing and more.
                      </p>
                      <p class="mt-4">Hours: 24x7 Chat</p>
                      <p class="mt-4">
                        For further queries, mail us at:{" "}
                        <Link
                          href={"mailto://sales@nestnepal.com.np"}
                          className="text-primaryBlue font-[500]"
                        >
                          sales@nestnepal.com.np
                        </Link>
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <CommonLinks
        handleNavbarContentState={handleNavbarContentState}
        sideLinksRef={sideLinksRef}
        updatePreviousOrder={updatePreviousOrder}
        setCurrentOrder={setCurrentOrder}
      />
    </div>
  );
};

export default DesktopNav;
