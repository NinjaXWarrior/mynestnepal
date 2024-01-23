"use client";

import { poppinsfont } from "@/components/font/poppins";
import React from "react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MenuBanner from "@/components/reusables/header/MenuBanner";
import { useRef } from "react";
import NavItem from "./NavItem";
import CommonLinks from "./CommonLinks";
import Image from "next/image";
import { useAnimation } from "framer-motion";

const DesktopNavNew = () => {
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

  const controls = useAnimation();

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
          Hosting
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
            controls.start({ x: "-100vw" });
          }}
        >
          Cloud Solutions
        </div>
      </div>
      <div ref={focusRef}>
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ y: "-100vh" }}
              animate={{ y: 0 }}
              exit={{ y: "-100vh" }}
              transition={{ duration: 0.5, origin: 1 }}
              className="absolute top-[81px] border-t-[#dcdcdc] border-[0.75px] border-x-0 border-b-0 left-0 w-full max-w-[99999px] h-[460px] py-10 bg-white z-10 overflow-hidden"
            >
              <AnimatePresence className="flex">
                {isDomainOpen && (
                  <motion.div
                    key={"domain"}
                    className="w-screen container"
                    initial={
                      buttonRef.current
                        ? previousOrder > 1
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                    transition={
                      buttonRef.current
                        ? { duration: 0.25, origin: 1 }
                        : { duration: 0.5, origin: 1 }
                    }
                    exit={buttonRef.current ? { x: "-100vw" } : { y: "-100vh" }}
                  >
                    <div
                      className={
                        "absolute grid grid-cols-4 mx-auto w-full h-full justify-between items-start"
                      }
                    >
                      <div className="col-span-1">
                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              href="/domains"
                              menuName="Search Your Domain"
                            >
                              <svg
                                height="20px"
                                viewBox="0 -0.5 25 25"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  fill-rule="evenodd"
                                  clip-rule="evenodd"
                                  d="M5.5 10.7655C5.50003 8.01511 7.44296 5.64777 10.1405 5.1113C12.8381 4.57483 15.539 6.01866 16.5913 8.55977C17.6437 11.1009 16.7544 14.0315 14.4674 15.5593C12.1804 17.0871 9.13257 16.7866 7.188 14.8415C6.10716 13.7604 5.49998 12.2942 5.5 10.7655Z"
                                  stroke="#000000"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                                <path
                                  d="M17.029 16.5295L19.5 19.0005"
                                  stroke="#000000"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="Transfer Your Domain"
                              href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                viewBox="0 0 24 24"
                              >
                                <g fill="none" fillRule="evenodd" stroke="none">
                                  <g>
                                    <path
                                      fillRule="nonzero"
                                      d="M0 0H24V24H0z"
                                    ></path>
                                    <path
                                      stroke="#0C0310"
                                      d="M19 7H5m15 10H5"
                                    ></path>
                                    <path
                                      stroke="#0C0310"
                                      d="M16 3l3.293 3.293a1 1 0 010 1.414L16 11M8 13l-3.293 3.293a1 1 0 000 1.414L8 21"
                                    ></path>
                                  </g>
                                </g>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="WHOIS Lookup"
                              href="/whois"
                            >
                              <svg
                                height="20px"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M20.501 6.028V6h-.02A10.28 10.28 0 0 0 4.519 6H4.5v.028a10.262 10.262 0 0 0 0 12.944V19h.02a10.28 10.28 0 0 0 15.962 0h.021v-.028a10.262 10.262 0 0 0 0-12.944zM13 6V3.272A4.533 4.533 0 0 1 15.54 6zm2.935 1a16.827 16.827 0 0 1 .853 5H13V7zM12 3.272V6H9.46A4.533 4.533 0 0 1 12 3.272zM12 7v5H8.212a16.827 16.827 0 0 1 .853-5zm-4.787 5H3.226a9.234 9.234 0 0 1 1.792-5h2.984a17.952 17.952 0 0 0-.79 5zm0 1a17.952 17.952 0 0 0 .789 5H5.018a9.234 9.234 0 0 1-1.792-5zm1 0H12v5H9.065a16.827 16.827 0 0 1-.853-5zM12 19v2.728A4.533 4.533 0 0 1 9.46 19zm1 2.728V19h2.54A4.533 4.533 0 0 1 13 21.728zM13 18v-5h3.788a16.827 16.827 0 0 1-.853 5zm4.787-5h3.987a9.234 9.234 0 0 1-1.792 5h-2.984a17.952 17.952 0 0 0 .79-5zm0-1a17.952 17.952 0 0 0-.789-5h2.984a9.234 9.234 0 0 1 1.792 5zm1.352-6h-2.501a8.524 8.524 0 0 0-1.441-2.398A9.306 9.306 0 0 1 19.139 6zM9.803 3.602A8.524 8.524 0 0 0 8.363 6H5.86a9.306 9.306 0 0 1 3.942-2.398zM5.861 19h2.501a8.524 8.524 0 0 0 1.441 2.398A9.306 9.306 0 0 1 5.861 19zm9.336 2.398A8.524 8.524 0 0 0 16.637 19h2.502a9.306 9.306 0 0 1-3.942 2.398z"></path>
                                <path fill="none" d="M0 0h24v24H0z"></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <Link
                              href="/domains"
                              onClick={() => handleNavbarContentState("child")}
                            >
                              <button
                                type="button"
                                className="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                              >
                                <div
                                  type="button"
                                  className="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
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
                                  <p>All Domain Options</p>
                                </div>
                              </button>
                            </Link>
                          </li>
                        </ul>
                      </div>

                      <div></div>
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
                    key={currentOrder}
                    className="w-screen container"
                    initial={
                      buttonRef.current
                        ? previousOrder >= 2
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    exit={
                      buttonRef.current
                        ? currentOrder >= 2
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                    transition={
                      buttonRef.current
                        ? { duration: 0.25, origin: 1 }
                        : { duration: 0.5, origin: 1 }
                    }
                  >
                    <div className="absolute grid grid-cols-4 container mx-auto justify-between items-start">
                      <div>
                        <p className="text-lg font-medium mb-4 px-5">
                          Web Hosting
                        </p>

                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              menuName="Web Hosting"
                              href="/web-hosting"
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                fill="#000"
                                version="1.1"
                                viewBox="0 0 60 60"
                                xmlSpace="preserve"
                              >
                                <path d="M59 16c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1H1C.4 0 0 .4 0 1v14c0 .6.4 1 1 1h3v6H1c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h3v6H1c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h58c.6 0 1-.4 1-1V45c0-.6-.4-1-1-1h-3v-6h3c.6 0 1-.4 1-1V23c0-.6-.4-1-1-1h-3v-6h3zM2 2h56v12H2V2zm56 56H2V46h56v12zm-4-14H6v-6h48v6zm4-8H2V24h56v12zm-4-14H6v-6h48v6z"></path>
                                <path d="M5 5H7V11H5z"></path>
                                <path d="M10 5H12V11H10z"></path>
                                <path d="M15 5H17V11H15z"></path>
                                <path d="M20 5H22V11H20z"></path>
                                <path d="M25 5H27V11H25z"></path>
                                <path d="M30 5H32V11H30z"></path>
                                <path d="M37 5H55V7H37z"></path>
                                <path d="M44 9H55V11H44z"></path>
                                <path d="M37 9H42V11H37z"></path>
                                <path d="M41 27H55V29H41z"></path>
                                <path d="M5 27H20V29H5z"></path>
                                <path d="M41 31H55V33H41z"></path>
                                <path d="M5 31H20V33H5z"></path>
                                <path d="M5 49H27V51H5z"></path>
                                <path d="M5 53H27V55H5z"></path>
                                <path d="M23 27H26V29H23z"></path>
                                <path d="M29 27H32V29H29z"></path>
                                <path d="M35 27H38V29H35z"></path>
                                <path d="M23 31H26V33H23z"></path>
                                <path d="M29 31H32V33H29z"></path>
                                <path d="M35 31H38V33H35z"></path>
                                <path d="M30 49H33V51H30z"></path>
                                <path d="M36 49H39V51H36z"></path>
                                <path d="M42 49H45V51H42z"></path>
                                <path d="M30 53H33V55H30z"></path>
                                <path d="M36 53H39V55H36z"></path>
                                <path d="M42 53H45V55H42z"></path>
                                <path d="M48 49H50V55H48z"></path>
                                <path d="M53 49H55V55H53z"></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              menuName="Cloud Hosting"
                              href="/cloud-hosting"
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                viewBox="0 -3 20 20"
                              >
                                <g fill="none" fillRule="evenodd" stroke="none">
                                  <g
                                    fill="#000"
                                    transform="translate(-380 -3442)"
                                  >
                                    <g transform="translate(56 160)">
                                      <path d="M340.445 3286.24s-.703-1.816-2.559-3.058c-4.282-2.867-10.156-.242-10.822 4.918-.005.038-.06.04-.029.032a3.993 3.993 0 00-3 4.404c.365 2.837 3.964 4.29 3.964 2.412 0-1.155-.42-.793-1.21-1.381-2.086-1.55.316-4.816 2.447-3.123-1.308-4.308 3.25-7.893 7.076-5.866 1.364.722 2.305 2.036 2.587 3.436 2.836-.102 4.52 3.769 1.584 5.54a.995.995 0 00-.484.849c0 .737.791 1.248 1.435.89.302-.167.586-.363.846-.587 2.997-2.577 1.883-7.336-1.835-8.465m-2.446 8.932v-.057c0 .007-.003.012-.003.018l.003.039m-.003-.04c-.01.542-.45.87-.996.87h-6c-1.558 0-1.09-2 0-2h6c.54 0 .976.589.996 1.13"></path>
                                    </g>
                                  </g>
                                </g>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="WordPress Hosting"
                              href="/wordpress-hosting-in-nepal"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                viewBox="0 0 32 32"
                              >
                                <path d="M16 1.004C7.718 1.004 1.004 7.718 1.004 16S7.718 30.996 16 30.996 30.996 24.282 30.996 16c-.011-8.277-6.718-14.984-14.995-14.996H16zM2.518 16v-.011c0-1.983.43-3.865 1.203-5.559l-.034.084 6.428 17.619C5.582 25.895 2.519 21.306 2.518 16zM16 29.476h-.009a13.5 13.5 0 01-3.895-.571l.096.025 4.045-11.754 4.143 11.355c.035.075.067.136.103.195l-.005-.009a13.235 13.235 0 01-4.467.761h-.01zm1.859-19.813c.809-.037 1.54-.131 1.54-.131a.563.563 0 00-.058-1.123l-.027.001h.001s-2.193.169-3.599.169c-1.33 0-3.561-.187-3.561-.187a.555.555 0 00-.096 1.106h.002s.675.076 1.406.112l2.099 5.755-2.962 8.847-4.91-14.583c.811-.037 1.542-.125 1.542-.125a.562.562 0 00-.053-1.12l-.029.001h.001s-2.182.172-3.591.172c-.25 0-.547-.01-.862-.019 2.488-3.641 6.616-6.003 11.296-6.013h.023c3.508 0 6.701 1.346 9.093 3.549l-.009-.009c-.057-.004-.114-.011-.176-.011a2.334 2.334 0 00-2.264 2.395v-.003a6.29 6.29 0 001.334 3.175l-.01-.012a7.027 7.027 0 011.112 3.715v.005a16.209 16.209 0 01-1.064 4.457l.038-.11-1.343 4.48-4.874-14.508zm9.974-.13c1.037 1.866 1.647 4.092 1.647 6.46 0 4.95-2.665 9.277-6.639 11.625l-.063.034 4.118-11.905a12.525 12.525 0 001.025-4.819v-.01-.029c0-.479-.032-.95-.093-1.412l.006.054z"></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="eCommerce Hosting"
                              href="/ecommerce-hosting-in-nepal"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                viewBox="0 0 64 64"
                              >
                                <g data-name="12 site">
                                  <path d="M17.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM11.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM23.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03z"></path>
                                  <path d="M58.5 3.5h-53a2.006 2.006 0 00-2 2v53a2.006 2.006 0 002 2h53a2.006 2.006 0 002-2v-53a2.006 2.006 0 00-2-2zm0 55h-53V14.67h53zm0-45.83h-53V5.5h53z"></path>
                                  <path d="M56.21 9.91a1 1 0 01-.01 1.41.96.96 0 01-.7.29.976.976 0 01-.71-.3l-.79-.8-.79.8a.976.976 0 01-.71.3.96.96 0 01-.7-.29 1 1 0 01-.01-1.41l.81-.83-.81-.82a1.008 1.008 0 01.01-1.42 1 1 0 011.41.01l.79.81.79-.81a1 1 0 011.41-.01 1.008 1.008 0 01.01 1.42l-.81.82zM49.5 9.08a1 1 0 01-1 1h-4a1 1 0 010-2h4a1 1 0 011 1zM20.15 42.89l3.63-2.09h17.67A2.889 2.889 0 0044 39.24l5.67-10.71a3.089 3.089 0 00-.22-3.22l-.72-1.02a2.906 2.906 0 00-2.34-1.22h-.01l-23.57.06-.15-1.54a3.084 3.084 0 00-3.03-2.81h-5.65a1 1 0 000 2h5.65a1.09 1.09 0 011.04 1.02l1.78 17.46-3.37 1.95a3.158 3.158 0 00-1.34 2.6v.28a3.113 3.113 0 002.83 3.13 4.653 4.653 0 00-.78 2.59 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h9.07a4.6 4.6 0 00-.77 2.57 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h1.81a1 1 0 000-2H20.79a1.107 1.107 0 01-1.05-1.15v-.28a1.211 1.211 0 01.41-.92zm22.09-4.59a.915.915 0 01-.79.5H24.41l-1.03-10.14 23.96-.01zm4.14-13.23h.01a.87.87 0 01.71.38l.73 1.02c.03.05.06.11.09.17l-24.75.02-.15-1.53zm-5.85 22.17a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57zm-16.34 0a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57z"></path>
                                </g>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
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
                                  className="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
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
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-lg font-medium mb-4 px-5">Servers</p>

                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="Nepal VPS"
                              href="/nepal-based-vps-hosting/"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                xmlnsXlink="http://www.w3.org/1999/xlink"
                                height="24"
                                width="24"
                                viewBox="-17.582 -4.664 71.571 87.246"
                              >
                                <use stroke="#003893" xlinkHref="#a"></use>
                                <path
                                  id="a"
                                  fill="#DC143C"
                                  d="M-15 37.57h60L-15 0v80h60l-60-60z"
                                ></path>
                                <g fill="#fff">
                                  <path d="M0 35.43c6.6 0 11.95-5.35 11.95-11.95a12.802 12.802 0 01-5.37 6.32l-1.02-.76 2-1.5-2.42-.62 1.28-2.17-2.5.36.37-2.48-2.17 1.3-.62-2.45-1.5 2-1.5-2-.63 2.44-2.16-1.28.37 2.5-2.5-.37 1.3 2.17-2.44.62 2 1.5-1 .77c-2.37-1.4-4.3-3.56-5.38-6.32 0 6.6 5.35 11.95 11.95 11.95zM-5.76 53.03l-5.36-.66 3.25 4.3-4.97 2.12 4.97 2.1-3.25 4.3 5.36-.66-.66 5.37 4.3-3.25L0 71.63l2.1-4.98 4.32 3.26-.66-5.36 5.36.67-3.25-4.3 4.97-2.1-4.97-2.12 3.25-4.3-5.36.65.66-5.36-4.3 3.25L0 45.95l-2.1 4.97-4.32-3.25.66 5.36z"></path>
                                </g>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="International VPS"
                              href="/vps-hosting/"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="black"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="lucide lucide-globe"
                              >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                <path d="M2 12h20" />
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <Link
                              href="/vps-hosting"
                              onClick={() => handleNavbarContentState("child")}
                            >
                              <button
                                type="button"
                                className="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                              >
                                <div
                                  type="button"
                                  className="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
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
                                  <p>All Server Options</p>
                                </div>
                              </button>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-lg font-medium mb-4 px-5">
                          Resellers
                        </p>

                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="Reseller Hosting"
                              href="/reseller-hosting/"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                fill="#000"
                                version="1.1"
                                viewBox="0 0 400.001 400"
                                xmlSpace="preserve"
                              >
                                <path d="M373.509 51.66H352.76V33.114c0-7.312-5.932-13.246-13.246-13.246H60.485c-7.314 0-13.246 5.935-13.246 13.246v68.875c0 7.316 5.932 13.245 13.246 13.245h279.029c7.314 0 13.246-5.929 13.246-13.245V78.146h20.749v243.711H352.76v-23.842c0-7.316-5.932-13.246-13.246-13.246H60.485c-7.314 0-13.246 5.93-13.246 13.246v23.842H26.491v-108.61H47.24v21.19c0 7.313 5.932 13.244 13.246 13.244h279.029c7.314 0 13.246-5.931 13.246-13.244v-68.872c0-7.315-5.932-13.245-13.246-13.245H60.485c-7.314 0-13.246 5.93-13.246 13.245v21.19H26.491C11.885 186.756 0 198.64 0 213.246v108.609c0 14.606 11.884 26.486 26.491 26.486H47.24v18.546c0 7.313 5.932 13.246 13.246 13.246h279.029c7.314 0 13.246-5.935 13.246-13.246v-18.546h20.749c14.606 0 26.491-11.88 26.491-26.486V78.148C400 63.54 388.115 51.66 373.509 51.66zM109.052 88.304c-11.462 0-20.751-9.293-20.751-20.75 0-11.462 9.29-20.751 20.751-20.751 11.459 0 20.749 9.289 20.749 20.751 0 11.457-9.29 20.75-20.749 20.75zm110.815-7.506c0 5.483-4.448 9.931-9.937 9.931-5.485 0-9.933-4.447-9.933-9.931V54.31c0-5.488 4.446-9.936 9.933-9.936s9.937 4.447 9.937 9.936v26.488zm44.149 0c0 5.483-4.445 9.931-9.933 9.931-5.485 0-9.933-4.447-9.933-9.931V54.31c0-5.488 4.446-9.936 9.933-9.936s9.933 4.447 9.933 9.936v26.488zm44.151 0c0 5.483-4.446 9.931-9.935 9.931-5.486 0-9.934-4.447-9.934-9.931V54.31c0-5.488 4.446-9.936 9.934-9.936 5.486 0 9.935 4.447 9.935 9.936v26.488zM288.3 186.759c0-5.486 4.446-9.936 9.934-9.936 5.486 0 9.935 4.449 9.935 9.936v26.488c0 5.486-4.446 9.937-9.935 9.937-5.486 0-9.934-4.449-9.934-9.937v-26.488zm-44.15 0c0-5.486 4.446-9.936 9.933-9.936s9.933 4.449 9.933 9.936v26.488c0 5.486-4.445 9.937-9.933 9.937-5.485 0-9.933-4.449-9.933-9.937v-26.488zm-44.15 0c0-5.486 4.447-9.936 9.934-9.936 5.485 0 9.936 4.449 9.936 9.936v26.488c0 5.486-4.448 9.937-9.936 9.937-5.486 0-9.934-4.45-9.934-9.937v-26.488zm-90.948-7.509c11.459 0 20.749 9.29 20.749 20.752s-9.29 20.752-20.749 20.752c-11.462 0-20.751-9.29-20.751-20.752s9.289-20.752 20.751-20.752zm0 173.953c-11.462 0-20.751-9.289-20.751-20.751 0-11.457 9.29-20.75 20.751-20.75 11.459 0 20.749 9.293 20.749 20.75 0 11.462-9.29 20.751-20.749 20.751zm110.815-7.507c0 5.487-4.448 9.936-9.937 9.936-5.485 0-9.933-4.446-9.933-9.936v-26.488c0-5.481 4.446-9.93 9.933-9.93s9.937 4.445 9.937 9.93v26.488zm44.149 0c0 5.487-4.445 9.936-9.933 9.936-5.485 0-9.933-4.446-9.933-9.936v-26.488c0-5.481 4.446-9.93 9.933-9.93s9.933 4.445 9.933 9.93v26.488zm44.151 0c0 5.487-4.446 9.936-9.935 9.936-5.486 0-9.934-4.446-9.934-9.936v-26.488c0-5.481 4.446-9.93 9.934-9.93 5.486 0 9.935 4.445 9.935 9.93v26.488z"></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <Link
                              href="/reseller-hosting"
                              onClick={() => handleNavbarContentState("child")}
                            >
                              <button
                                type="button"
                                className="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                              >
                                <div
                                  type="button"
                                  className="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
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
                                  <p>All Reseller Options</p>
                                </div>
                              </button>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <MenuBanner
                          title="Get 70% OFF on Cloud Hosting"
                          des="Premium web hosting with free bundled services like domain, SSL & emails. Kickstart your online journey today."
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="80"
                            height="80"
                            fill="none"
                            viewBox="0 0 110 110"
                          >
                            <g fill="#3166C2" clipPath="url(#clip0_219_4504)">
                              <path d="M22.845 11.602H11.077C4.968 11.602 0 16.57 0 22.678v57.769c0 4.297 2.52 8.242 6.418 10.051a2.149 2.149 0 001.809-3.897 6.808 6.808 0 01-3.93-6.154v-57.77a6.787 6.787 0 016.78-6.779h11.768a2.149 2.149 0 000-4.296z"></path>
                              <path d="M98.924 11.602H80.516C80.363 5.179 75.094 0 68.636 0H41.365c-6.556 0-11.888 5.333-11.888 11.888v12.318H14.753a2.149 2.149 0 000 4.297h14.724v6.875H14.753a2.149 2.149 0 000 4.297h14.724v6.875H14.753a2.149 2.149 0 000 4.296h14.724v6.875H14.753a2.149 2.149 0 000 4.297h14.724v11.626c-6.206.655-11.058 5.916-11.058 12.289 0 .336.013.673.041 1.01a12.302 12.302 0 00-6.17 10.698c0 6.815 5.547 12.359 12.365 12.359h56.65c9.045 0 16.405-7.356 16.405-16.397 0-9.041-7.36-16.396-16.406-16.396-.907 0-1.806.073-2.693.22-1.987-6.35-6.607-11.703-12.68-14.576a2.148 2.148 0 10-1.837 3.885A19.873 19.873 0 0174.5 78.682a16.41 16.41 0 00-7.564 7 2.149 2.149 0 003.76 2.08 12.152 12.152 0 017.453-5.844 12.15 12.15 0 013.154-.415c6.677 0 12.109 5.428 12.109 12.1s-5.432 12.1-12.109 12.1H24.656c-4.45 0-8.069-3.616-8.069-8.062a8.032 8.032 0 015.038-7.471 2.149 2.149 0 001.29-2.462 8.116 8.116 0 01-.2-1.775c0-4.445 3.62-8.062 8.069-8.062 1.228 0 2.407.269 3.503.798a2.15 2.15 0 002.939-1.164c1.874-4.875 5.694-8.88 10.48-10.988a2.148 2.148 0 10-1.733-3.933c-5.175 2.28-9.422 6.382-11.906 11.43-.097-.027-.196-.051-.294-.076v-62.05c0-4.186 3.406-7.591 7.592-7.591h27.27c4.186 0 7.592 3.405 7.592 7.59v52.784a2.149 2.149 0 004.297 0v-2.653h14.723a2.149 2.149 0 000-4.297H80.524v-6.875h14.723a2.149 2.149 0 000-4.296H80.524v-6.875h14.723a2.149 2.149 0 000-4.297H80.524v-6.875h14.723a2.149 2.149 0 000-4.297H80.524v-8.308h18.4a6.787 6.787 0 016.779 6.78v57.77a6.773 6.773 0 01-1.697 4.486 2.148 2.148 0 103.22 2.846A11.064 11.064 0 00110 80.447v-57.77c0-6.107-4.969-11.075-11.076-11.075z"></path>
                              <path d="M64.453 13.75H45.547a2.149 2.149 0 000 4.297h18.906a2.149 2.149 0 000-4.297zM64.453 36.094H45.547a2.149 2.149 0 000 4.297h18.906a2.149 2.149 0 000-4.297zM64.453 24.922H45.547a2.149 2.149 0 000 4.297h18.906a2.149 2.149 0 000-4.297zM64.453 47.266H45.547a2.149 2.149 0 000 4.297h18.906a2.149 2.149 0 000-4.297zM55.74 60.553h-.081a2.149 2.149 0 000 4.297h.067a2.149 2.149 0 00.013-4.297zM66.25 92.994a2.149 2.149 0 00-2.148 2.149v.033a2.149 2.149 0 004.296 0v-.033a2.149 2.149 0 00-2.148-2.149zM23.518 66.951a6.086 6.086 0 00-6.08 6.08 2.149 2.149 0 004.297 0c0-.983.8-1.783 1.783-1.783a2.149 2.149 0 000-4.297zM86.392 66.951a2.148 2.148 0 000 4.297c.982 0 1.782.8 1.782 1.782a2.149 2.149 0 004.297 0 6.086 6.086 0 00-6.08-6.079z"></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_219_4504">
                                <path fill="#fff" d="M0 0H110V110H0z"></path>
                              </clipPath>
                            </defs>
                          </svg>
                        </MenuBanner>
                      </div>
                    </div>
                  </motion.div>
                )}
                {isCloudOpen && (
                  <motion.div
                    key={"cloud"}
                    className="w-screen container"
                    initial={
                      buttonRef.current
                        ? previousOrder >= 3
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    exit={
                      buttonRef.current
                        ? currentOrder >= 3
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                    transition={
                      buttonRef.current
                        ? { duration: 0.25, origin: 1 }
                        : { duration: 10, origin: 1 }
                    }
                  >
                    <div className="absolute grid grid-cols-4 items-start container justify-between mx-auto">
                      <div className="w-4/4 col-span-1">
                        <p className="text-lg font-medium mb-4 px-5">
                          Email Solution With Productivity
                        </p>

                        <ul className="space-y-2">
                          <li className="text-sm menu-bold">
                            <NavItem
                              menuName="Google Workspace"
                              href="/g-suite"
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                fill="none"
                                viewBox="0 0 16 16"
                              >
                                <path
                                  fill="#4285F4"
                                  d="M14.9 8.161c0-.476-.039-.954-.121-1.422h-6.64v2.695h3.802a3.24 3.24 0 01-1.407 2.127v1.75h2.269c1.332-1.22 2.097-3.02 2.097-5.15z"
                                ></path>
                                <path
                                  fill="#34A853"
                                  d="M8.14 15c1.898 0 3.499-.62 4.665-1.69l-2.268-1.749c-.631.427-1.446.669-2.395.669-1.836 0-3.393-1.232-3.952-2.888H1.85v1.803A7.044 7.044 0 008.14 15z"
                                ></path>
                                <path
                                  fill="#FBBC04"
                                  d="M4.187 9.342a4.17 4.17 0 010-2.68V4.859H1.849a6.97 6.97 0 000 6.286l2.338-1.803z"
                                ></path>
                                <path
                                  fill="#EA4335"
                                  d="M8.14 3.77a3.837 3.837 0 012.7 1.05l2.01-1.999a6.786 6.786 0 00-4.71-1.82 7.042 7.042 0 00-6.29 3.858L4.186 6.66c.556-1.658 2.116-2.89 3.952-2.89z"
                                ></path>
                              </svg>
                            </NavItem>
                          </li>
                          {/* <li className="text-sm menu-bold">
                      <NavItem
                        href="/ox-app-suite"
                        menuName="OX Mail Suite"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          version="1"
                          viewBox="0 0 297 170"
                        >
                          <path
                            d="M2582 1267c-47-50-10-137 58-137 41 0 80 39 80 80 0 69-91 107-138 57zm107-13c12-15 21-35 21-46 0-24-44-68-68-68-33 0-72 38-72 71 0 65 80 93 119 43z"
                            transform="matrix(.1 0 0 -.1 0 170)"
                          ></path>
                          <path
                            d="M2611 1213c0-41 2-44 10-24l9 23 21-23c18-21 19-22 10-3-7 15-7 24 1 32 15 15-7 42-33 42-16 0-19-7-18-47zm39 16c0-5-7-9-15-9-15 0-20 12-9 23 8 8 24-1 24-14zM408 1246c-65-18-111-56-142-118-26-51-26-54-26-282 0-212 2-233 21-273 25-53 86-106 138-121 26-8 157-12 412-12 373 0 374 0 425 24 56 26 98 74 120 133 17 48 19 424 3 488-14 54-67 118-123 148-40 21-50 22-411 24-277 2-382-1-417-11zm714-401l3-245H480v490h639l3-245z"
                            transform="matrix(.1 0 0 -.1 0 170)"
                          ></path>
                          <path
                            d="M1573 1063l197-198-212-212-213-213h340l127 127 128 128 128-128 127-127h340l-213 213-212 212 197 198 198 197h-341l-112-113-112-114-112 114-112 113h-341l198-197z"
                            transform="matrix(.1 0 0 -.1 0 170)"
                          ></path>
                        </svg>
                      </NavItem>
                    </li> */}
                          <li className="text-sm menu-bold">
                            <NavItem
                              menuName="Zoho Workplace"
                              href="/zoho/"
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                            >
                              <Image
                                src="/images/header/zoho.png"
                                alt="zoho"
                                width={20}
                                height={20}
                                className="h-[20px] w-[20px]"
                              />
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
                            <NavItem
                              handleNavbarContentState={
                                handleNavbarContentState
                              }
                              menuName="Microsoft Office 365"
                              href="/microsoft-office-365"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                fill="none"
                                viewBox="0 0 16 16"
                              >
                                <path
                                  fill="#F35325"
                                  d="M1 1h6.5v6.5H1V1z"
                                ></path>
                                <path
                                  fill="#81BC06"
                                  d="M8.5 1H15v6.5H8.5V1z"
                                ></path>
                                <path
                                  fill="#05A6F0"
                                  d="M1 8.5h6.5V15H1V8.5z"
                                ></path>
                                <path
                                  fill="#FFBA08"
                                  d="M8.5 8.5H15V15H8.5V8.5z"
                                ></path>
                              </svg>
                            </NavItem>
                          </li>
                          <li className="text-sm menu-bold">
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
                                  className="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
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
                                  <p>All Productivity Options</p>
                                </div>
                              </button>
                            </Link>
                          </li>
                        </ul>
                      </div>

                      <div></div>
                      <div></div>

                      <div className="space-y-4">
                        <MenuBanner
                          title="Get 25% OFF on Google Workspace"
                          des="Tap into time-saving apps that help you stay on top of your calendar, collaborate on files, update your status, and more."
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="80"
                            height="80"
                            fill="none"
                            viewBox="0 0 110 110"
                          >
                            <g clipPath="url(#clip0_224_4629)">
                              <path
                                fill="url(#paint0_linear_224_4629)"
                                d="M30.45 30.666c6.292-6.345 15.005-10.282 24.584-10.273a34.484 34.484 0 0123 8.777c.876.781 2.282.73 3.111-.1l11.213-11.212a2.276 2.276 0 00-.062-3.28C82.303 5.353 68.885-.212 54.162.006 39.278.228 25.814 6.41 16.034 16.25c-1.09 1.097.185 14.378.185 14.378s8.092 6.23 14.231.039z"
                              ></path>
                              <path
                                fill="url(#paint1_linear_224_4629)"
                                d="M30.45 30.666c6.292-6.345 15.005-10.282 24.584-10.273a34.482 34.482 0 0123 8.777c.876.781 2.282.73 3.111-.1l6.435-6.434a32.13 32.13 0 01-1.653-1.365C77.54 13.84 66.626 9.115 54.511 9.24 41.946 9.375 30.66 14.5 22.5 22.717c-.893.898-1.243 7.925-1.243 7.925s1.047-.095 9.192.025z"
                              ></path>
                              <path
                                fill="url(#paint2_linear_224_4629)"
                                d="M20.395 54.687c-.086 9.736 3.848 18.553 10.241 24.892L25.73 90.17l-9.511 3.829C6.218 84.053.021 70.29 0 55.079c-.022-15.104 6.11-28.85 16.034-38.83l14.417 14.417c-6.139 6.19-9.974 14.673-10.056 24.021z"
                              ></path>
                              <path
                                fill="url(#paint3_linear_224_4629)"
                                d="M20.396 54.687c-.086 9.736 3.848 18.554 10.24 24.893l-7.883 7.885C14.57 79.338 9.443 68.137 9.247 55.74c-.205-12.896 4.879-24.588 13.256-33.022l7.948 7.948c-6.138 6.19-9.973 14.673-10.055 24.021z"
                              ></path>
                              <path
                                fill="url(#paint4_linear_224_4629)"
                                d="M79.392 79.608c-6.306 6.248-15.012 10.059-24.616 9.998-9.413-.06-17.933-3.879-24.137-10.029l-14.42 14.42c9.906 9.852 23.544 15.957 38.608 16.003 15.096.046 28.824-6.161 38.811-16.146l-4.121-8.812-10.125-5.434z"
                              ></path>
                              <path
                                fill="url(#paint5_linear_224_4629)"
                                d="M79.392 79.607c-6.307 6.249-15.013 10.06-24.616 10-9.413-.06-17.933-3.879-24.137-10.03l-7.886 7.886C31.025 95.681 42.419 100.76 55 100.76s23.975-5.08 32.248-13.297l-7.856-7.856z"
                              ></path>
                              <path
                                fill="url(#paint6_linear_224_4629)"
                                d="M110 49.352a1.963 1.963 0 00-1.963-1.964H56.842c-.971 0-1.759.788-1.759 1.759v16.927c0 .971.788 1.759 1.759 1.759h25.002c2.576 0 4.175 2.81 2.85 5.019a34.472 34.472 0 01-5.281 6.733c-.008.007-.013.015-.02.023L93.64 93.856c.672-.673 1.355-1.346 2.043-2.02C104.586 81.961 110 68.863 110 54.573v-5.222z"
                              ></path>
                              <path
                                fill="url(#paint7_linear_224_4629)"
                                d="M98.448 69.403c2.012-6.082-2.495-12.354-8.901-12.354H55.083v9.025c0 .971.788 1.759 1.759 1.759h25.002c2.576 0 4.175 2.81 2.85 5.019a34.472 34.472 0 01-5.262 6.712c-.014.015-.025.029-.04.044l7.856 7.855a45.792 45.792 0 009.889-14.585c.48-1.137.918-2.295 1.311-3.475z"
                              ></path>
                            </g>
                            <defs>
                              <linearGradient
                                id="paint0_linear_224_4629"
                                x1="15.593"
                                x2="93.025"
                                y1="16.704"
                                y2="16.704"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#FF637B"></stop>
                                <stop offset="1" stopColor="#F90217"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint1_linear_224_4629"
                                x1="74.233"
                                x2="25.584"
                                y1="46.453"
                                y2="-2.196"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#FF637B"></stop>
                                <stop offset="1" stopColor="#F90217"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint2_linear_224_4629"
                                x1="1.308"
                                x2="31.217"
                                y1="40.306"
                                y2="70.215"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#FFD833"></stop>
                                <stop offset="1" stopColor="#F2B631"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint3_linear_224_4629"
                                x1="38.014"
                                x2="6.057"
                                y1="70.477"
                                y2="38.52"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#FFD833"></stop>
                                <stop offset="1" stopColor="#F2B631"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint4_linear_224_4629"
                                x1="50.263"
                                x2="66.95"
                                y1="86.914"
                                y2="103.602"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#28A265"></stop>
                                <stop offset="1" stopColor="#28895E"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint5_linear_224_4629"
                                x1="76.319"
                                x2="28.047"
                                y1="108.782"
                                y2="60.51"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#28A265"></stop>
                                <stop offset="1" stopColor="#28895E"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint6_linear_224_4629"
                                x1="78.507"
                                x2="104.103"
                                y1="53.635"
                                y2="79.232"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#7FAEF4"></stop>
                                <stop offset="1" stopColor="#4C8DF1"></stop>
                              </linearGradient>
                              <linearGradient
                                id="paint7_linear_224_4629"
                                x1="99.943"
                                x2="66.713"
                                y1="87.611"
                                y2="54.381"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#7FAEF4"></stop>
                                <stop offset="1" stopColor="#4C8DF1"></stop>
                              </linearGradient>
                              <clipPath id="clip0_224_4629">
                                <path fill="#fff" d="M0 0H110V110H0z"></path>
                              </clipPath>
                            </defs>
                          </svg>
                        </MenuBanner>
                      </div>
                    </div>
                  </motion.div>
                )}
                {isContactOpen && (
                  <motion.div
                    key={"contact"}
                    className="w-screen container"
                    initial={
                      buttonRef.current
                        ? previousOrder > 4
                          ? { x: "-100vw" }
                          : { x: "100vw" }
                        : { y: "-100vh" }
                    }
                    exit={buttonRef.current ? { x: "100vw" } : { y: "-100vh" }}
                    animate={buttonRef.current ? { x: 0 } : { y: 0 }}
                    transition={
                      buttonRef.current
                        ? { duration: 0.25, origin: 1 }
                        : { duration: 10, origin: 1 }
                    }
                  >
                    <div class="absolute grid sm:grid-cols-2 gap-16 container mx-auto">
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
                          <li>
                            <Link
                              class="underline text-[#09757a]"
                              href="tel:+9779820102536"
                            >
                              +977-9820102536
                            </Link>
                          </li>
                          <li>
                            <Link
                              class="underline text-[#09757a]"
                              href="tel:+977015917627"
                            >
                              +977-01-5917627
                            </Link>{" "}
                            &nbsp;(Sunday to Friday 11 AM to 6 PM NPT)
                          </li>
                          <li>
                            <Link
                              class="underline text-[#09757a]"
                              href="tel:+977015917927"
                            >
                              +977-01-5917927
                            </Link>{" "}
                            &nbsp;(Sunday to Friday 11 AM to 6 PM NPT)
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p class="text-3xl font-medium mb-4">Chat Now</p>
                        <p>
                          Chat with our sales & support team for quick answers
                          on product features, pricing and more.
                        </p>
                        <p class="mt-4">Hours: 24x7 Chat</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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

export default DesktopNavNew;
