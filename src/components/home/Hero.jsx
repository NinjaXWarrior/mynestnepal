"use client";

import Image from "next/image";
import Script from "next/script";
import React, { use, useEffect, useRef } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import Ticker from "../reusables/Ticker";
import Link from "next/link";
import TrustedBy from "./TrustedBy";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";

const Hero = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("web-hosting");

  useEffect(() => {
    return setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain
    );
  }, [domain]);

  const reference = useRef(null);

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section
        ref={reference}
        class="text-[#424B57] bg-gradient-to-r from-[#FFFFFF] to-[#FFFFFF] relative"
      >
        <div className="px-8 lg:px-16 pt-14 lg:py-0">
          <div className="md:container grid grid-cols-1 xl:grid-cols-2 w-full items-center">
            <div className="flex flex-col items-start justify-center lg:pt-16 lg:pb-28 md:px-6">
              <div className="relative w-fit">
                {/* <Image
                  src={"/images/home/slant-bord.png"}
                  width={175}
                  height={175}
                  alt="hosting in nepal"
                />
                <h1
                  class={
                    "absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] whitespace-nowrap text-[#4F13CF] font-[500] italic tracking-wider text-[14px] " +
                    poppinsfont
                  }
                >
                  
                </h1> */}
                <h1
                  className={
                    "whitespace-nowrap bg-gradient-to-r from-[#1818B3]/20 to-[#FFFFFF] font-[500]  leading-[21px] text-[14px] text-[#1818B3] px-6 py-2 w-fit  " +
                    poppinsfont
                  }
                >
                  HOSTING IN NEPAL
                </h1>
              </div>

              <h2
                class={
                  "w-full mt-3 mb-3 font-[600] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[32px] md:text-left lg:text-left relative leading-[48px] non-italic text-[#242424] " +
                  sourceserifprofont
                }
              >
                Scale the Summit of{" "}
                {/* <div className="relative w-fit my-2 ms-[-8px]">
                  <Image
                    src={"/images/home/slant-bord-2.png"}
                    width={425}
                    height={425}
                  />
                  <span className="text-primaryBlue w-fit italic whitespace-nowrap absolute top-[50%] left-4 -translate-y-[50%]">
                    Hosting Excellence
                  </span>
                </div>{" "} */}
                <div className="text-primaryBlue w-fit py-1 my-2 italic whitespace-nowrap">
                  Hosting Excellence
                </div>
                <div className="flex">
                  with (
                  <Image
                    src="/images/svgicons/AvatarGroup.svg"
                    alt="Hosting Excellence"
                    width={104}
                    height={40}
                  />{" "}
                  ) Nest Nepal.
                </div>
              </h2>
              <p
                class={
                  "mt-2 w-full lg:w-4/5 lg:text-left md:text-left leading-6 text-[#393939] " +
                  poppinsfont
                }
              >
                Enjoy faster page load times, bulletproof security and 24/7
                friendly support. Join over 50,000+ customers who rely on us for
                a robust online foundation.
              </p>
              {/* 
              <div
                className={
                  "mt-8 flex flex-col lg:flex-row text-[#000000] " + poppinsfont
                }
              >
                <div class="flex">
                  <svg
                    width="60"
                    height="52"
                    viewBox="0 0 60 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M43.5865 44.9044H32.2876L31.1054 43.7222L34.072 40.7556C34.3979 40.4296 34.534 39.966 34.4358 39.5155C34.3376 39.0652 34.0211 38.7004 33.5892 38.5397L18.1042 32.7767C17.5607 32.5743 16.9678 32.7033 16.5575 33.1138C16.1473 33.5241 16.0181 34.1168 16.2205 34.6604L20.033 44.9044H4.50773C2.99133 44.9044 1.75781 43.6709 1.75781 42.1546V23.1946C1.75781 22.7091 1.36441 22.3157 0.878906 22.3157C0.393398 22.3157 0 22.7091 0 23.1946V42.1546C0 44.6401 2.02219 46.6623 4.50773 46.6623H20.6872L21.9834 50.1452C22.1441 50.5774 22.509 50.894 22.9595 50.9922C23.4098 51.0905 23.8737 50.9543 24.1993 50.6284L27.1659 47.6619L30.1859 50.6818C30.4714 50.9673 30.8464 51.1098 31.2214 51.1098C31.5966 51.1098 31.9717 50.9671 32.2573 50.6817L34.1254 48.8138C34.6963 48.2426 34.6962 47.3133 34.1252 46.7422L34.0454 46.6625H43.5864C44.0719 46.6625 44.4653 46.2692 44.4653 45.7836C44.4653 45.2981 44.0719 44.9044 43.5865 44.9044ZM31.2216 49.2312L27.7875 45.7971C27.6158 45.6256 27.3909 45.5398 27.1659 45.5398C26.9411 45.5398 26.7161 45.6256 26.5444 45.7971L23.408 48.9335L18.0912 34.6474L32.3771 39.9643L29.2407 43.1008C28.8975 43.4441 28.8975 44.0005 29.2409 44.3438L32.6749 47.7777L31.2216 49.2312Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M55.4923 0.890503H52.4194C51.9339 0.890503 51.5405 1.2839 51.5405 1.76941C51.5405 2.25492 51.9339 2.64832 52.4194 2.64832H55.4923C57.0086 2.64832 58.2422 3.88183 58.2422 5.39824V10.905H1.75781V5.39824C1.75781 3.88195 2.99133 2.64832 4.50773 2.64832H48.3545C48.84 2.64832 49.2334 2.25492 49.2334 1.76941C49.2334 1.2839 48.84 0.890503 48.3545 0.890503H4.50773C2.02219 0.890503 0 2.91269 0 5.39824V19.2395C0 19.725 0.393398 20.1184 0.878906 20.1184C1.36441 20.1184 1.75781 19.725 1.75781 19.2395V12.6629H58.2422V42.1546C58.2422 43.6709 57.0087 44.9045 55.4923 44.9045H47.7979C47.3123 44.9045 46.9189 45.2979 46.9189 45.7834C46.9189 46.2689 47.3123 46.6623 47.7979 46.6623H55.4923C57.9778 46.6623 60 44.6401 60 42.1546V5.39824C60 2.91269 57.9778 0.890503 55.4923 0.890503Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M5.82422 6.77677C5.82422 7.67595 6.55312 8.40486 7.45219 8.40486C8.35125 8.40486 9.08016 7.67595 9.08016 6.77677C9.08016 5.87759 8.35125 5.1488 7.45219 5.1488C6.55312 5.1488 5.82422 5.87759 5.82422 6.77677Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M10.832 6.77677C10.832 7.67595 11.5609 8.40486 12.46 8.40486C13.3591 8.40486 14.088 7.67595 14.088 6.77677C14.088 5.87759 13.3591 5.1488 12.46 5.1488C11.5609 5.1488 10.832 5.87759 10.832 6.77677Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M15.8403 6.77677C15.8403 7.67595 16.5692 8.40486 17.4683 8.40486C18.3674 8.40486 19.0963 7.67595 19.0963 6.77677C19.0963 5.87759 18.3674 5.1488 17.4683 5.1488C16.5692 5.1488 15.8403 5.87759 15.8403 6.77677Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M10.7586 32.0129H10.7637C11.1352 32.0129 11.4668 31.7792 11.5915 31.4291L13.7686 25.3199L15.8489 31.4179C15.9698 31.7724 16.3024 32.0114 16.6771 32.013H16.6807C17.0539 32.013 17.3865 31.7772 17.5102 31.4247L20.4614 23.0053C20.622 22.5473 20.3808 22.0458 19.9226 21.8851C19.4648 21.7245 18.963 21.9657 18.8024 22.4239L16.6918 28.4449L14.6186 22.367C14.3835 21.5946 13.2039 21.5874 12.9588 22.3557L10.7787 28.4735L8.70492 22.4387C8.54719 21.9795 8.04727 21.735 7.58813 21.8932C7.1291 22.0509 6.88477 22.5509 7.04262 23.01L9.93246 31.4196C10.0538 31.7728 10.3852 32.0107 10.7586 32.0129Z"
                      fill="#008585"
                    ></path>
                    <path
                      d="M27.0204 32.0129H27.0254C27.3969 32.0129 27.7285 31.7793 27.8532 31.4291L30.0303 25.3199L32.1106 31.418C32.2316 31.7725 32.5641 32.0114 32.9388 32.0131H32.9424C33.3157 32.0131 33.6482 31.7773 33.7719 31.4248L36.7231 23.0053C36.8837 22.5474 36.6425 22.0458 36.1843 21.8851C35.7266 21.7246 35.2248 21.9658 35.0641 22.424L32.9536 28.4449L30.8803 22.367C30.6451 21.5945 29.4656 21.5875 29.2205 22.3558L27.0404 28.4735L24.9666 22.4388C24.8089 21.9797 24.3088 21.7351 23.8498 21.8933C23.3908 22.0511 23.1465 22.5511 23.3043 23.0101L26.1942 31.4197C26.3156 31.7728 26.647 32.0107 27.0204 32.0129Z"
                      fill="#008585"
                    ></path>
                    <path
                      d="M43.0186 32.0129H43.0236C43.395 32.0129 43.7267 31.7792 43.8514 31.4291L46.0285 25.3199L48.1088 31.4179C48.2297 31.7724 48.5623 32.0114 48.937 32.013H48.9406C49.3138 32.013 49.6464 31.7772 49.77 31.4247L52.7212 23.0053C52.8817 22.5473 52.6405 22.0458 52.1823 21.8851C51.7245 21.7245 51.2228 21.9657 51.0622 22.4239L48.9517 28.4449L46.8784 22.367C46.6435 21.5946 45.4636 21.5874 45.2187 22.3557L43.0386 28.4735L40.9647 22.4388C40.807 21.9798 40.3076 21.7353 39.8479 21.8933C39.3889 22.051 39.1445 22.5511 39.3024 23.0101L42.1923 31.4197C42.3137 31.7728 42.645 32.0107 43.0186 32.0129Z"
                      fill="#008585"
                    ></path>
                  </svg>
                  <div class="flex-col pl-4">
                    <p class="font-semibold">10,000+</p>
                    <p className="text-[14px]">Websites Hosted</p>
                  </div>
                </div>
                <div class="flex pt-6 lg:pt-0 lg:ps-8">
                  <svg
                    width="52"
                    height="46"
                    viewBox="0 0 46 60"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M42.9864 33.2735L34.0276 19.2294C35.2969 18.5623 36.1652 17.2312 36.1652 15.7004C36.1652 14.0249 35.1251 12.5886 33.657 12.0006L36.371 2.51207C36.4881 2.10271 36.374 1.66217 36.073 1.3611C34.2676 -0.444163 31.3302 -0.444163 29.5249 1.3611C29.093 1.79296 28.5189 2.03075 27.9082 2.03075C27.2975 2.03075 26.7233 1.79296 26.2888 1.35829L26.283 1.35255C24.4841 -0.446625 21.5518 -0.451664 19.7456 1.34188L19.7119 1.3754C18.8204 2.26057 17.3725 2.25799 16.4843 1.36966L16.4757 1.3611C14.6703 -0.444163 11.733 -0.444163 9.92759 1.3611C9.6264 1.66241 9.51237 2.1033 9.62968 2.51289L12.3495 11.9984C10.8783 12.5848 9.83536 14.0227 9.83536 15.7006C9.83536 17.2314 10.7035 18.5625 11.973 19.2295L3.01404 33.2735C-0.451869 38.7067 -0.671491 45.3242 2.42655 50.9752C5.52459 56.6262 11.2216 60 17.6663 60H28.3341C34.7786 60 40.4756 56.6262 43.5738 50.9752C46.6718 45.3242 46.4523 38.7067 42.9864 33.2735ZM14.8182 3.01847L14.8268 3.02702C16.626 4.82608 19.5582 4.831 21.3643 3.03769L21.3979 3.00417C22.2893 2.119 23.7372 2.12158 24.6282 3.01261L24.634 3.01835C26.4394 4.82362 29.3767 4.82362 31.1821 3.01835C31.9167 2.28377 33.0309 2.15451 33.899 2.63055L31.3006 11.7158H14.707L12.1018 2.63044C12.97 2.15451 14.0838 2.28401 14.8182 3.01847ZM41.5186 49.8485C38.8383 54.7374 33.9096 57.6562 28.3342 57.6562H17.6664C12.091 57.6562 7.16226 54.7375 4.48202 49.8485C1.80178 44.9596 1.99176 39.2346 4.99018 34.5341L14.4624 19.6851H17.7265C18.3738 19.6851 18.8985 19.1604 18.8985 18.5131C18.8985 17.8658 18.3738 17.3412 17.7265 17.3412H13.82C12.9152 17.3412 12.1792 16.6052 12.1792 15.7004C12.1792 14.7957 12.9152 14.0597 13.82 14.0597H13.8238H32.1805C33.0852 14.0597 33.8212 14.7957 33.8212 15.7004C33.8212 16.6052 33.0852 17.3412 32.1805 17.3412H28.274C27.6268 17.3412 27.1021 17.8658 27.1021 18.5131C27.1021 19.1604 27.6268 19.6851 28.274 19.6851H31.538L41.0104 34.5341C44.0088 39.2345 44.1988 44.9595 41.5186 49.8485Z"
                      fill="#393939"
                    ></path>
                    <path
                      d="M25.0666 38.2733C24.7726 38.1693 24.4724 38.0612 24.1724 37.9488V32.6373C24.967 32.8711 25.4976 33.2502 25.5201 33.2666C26.0357 33.6528 26.7671 33.5503 27.1566 33.0362C27.5475 32.5203 27.4461 31.7853 26.9302 31.3943C26.8614 31.3422 25.7718 30.5333 24.1724 30.2271V29.0607C24.1724 28.4135 23.6477 27.8888 23.0005 27.8888C22.3532 27.8888 21.8285 28.4135 21.8285 29.0607V30.2186C21.63 30.2567 21.4288 30.3049 21.2248 30.3662C19.5754 30.8618 18.3426 32.2723 18.0073 34.0474C17.7013 35.6682 18.2206 37.2314 19.3625 38.127C19.9822 38.613 20.7565 39.0569 21.8285 39.5282V46.325C20.9056 46.2667 20.2882 46.0566 19.259 45.3834C18.7175 45.0289 17.991 45.1809 17.6367 45.7225C17.2823 46.2642 17.4342 46.9905 17.9759 47.3449C19.4766 48.3266 20.4928 48.6047 21.8285 48.6704V49.8824C21.8285 50.5296 22.3532 51.0543 23.0005 51.0543C23.6477 51.0543 24.1724 50.5296 24.1724 49.8824V48.5487C26.682 47.999 28.1498 45.9049 28.4791 43.9459C28.9095 41.3847 27.5701 39.1581 25.0666 38.2733ZM20.809 36.2826C20.3585 35.9293 20.1675 35.2394 20.3105 34.4822C20.442 33.7858 20.9105 32.9461 21.8285 32.6354V36.9274C21.4432 36.722 21.0955 36.5073 20.809 36.2826ZM26.1675 43.5571C25.9988 44.5609 25.3213 45.6255 24.1723 46.0959V40.4426C24.2105 40.4562 24.2467 40.4694 24.2854 40.4831C26.3866 41.2258 26.2573 43.0238 26.1675 43.5571Z"
                      fill="#F58401"
                    ></path>
                    <path
                      d="M23.0001 19.6851C23.3083 19.6851 23.6107 19.5597 23.8286 19.3417C24.0466 19.1237 24.172 18.8214 24.172 18.5131C24.172 18.2049 24.0466 17.9025 23.8286 17.6846C23.6107 17.4666 23.3083 17.3412 23.0001 17.3412C22.6918 17.3412 22.3895 17.4666 22.1715 17.6846C21.9535 17.9025 21.8281 18.2049 21.8281 18.5131C21.8281 18.8214 21.9535 19.1237 22.1715 19.3417C22.3895 19.5597 22.6917 19.6851 23.0001 19.6851Z"
                      fill="#393939"
                    ></path>
                  </svg>
                  <div class="flex-col pl-4">
                    <p class="font-semibold">Rs. 90/mo</p>
                    <p className="text-[14px] max-w-[125px]">
                      Web Hosting, SSL, Email & Backups
                    </p>
                  </div>
                </div>
              </div> */}

              <div className="my-[32px] flex items-center justify-center">
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className={`text-[#242424] text-[24px] font-bold`}>
                    10,000 +
                  </div>
                  <div
                    className={
                      "text-[#242424] text-[14px] font-[400] " + poppinsfont
                    }
                  >
                    Websites Hosted
                  </div>
                </div>
                <div className=" bg-[#9E9E9E] w-[2px] h-[71px] mx-6 "></div>
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className={`text-[#242424] text-[24px] font-bold`}>
                    Rs. 90/mo
                  </div>
                  <div
                    className={
                      "text-[#242424] text-[14px] font-[400] " + poppinsfont
                    }
                  >
                    Starting Only at
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <Link
                  href="web-hosting"
                  className={
                    "bg-primaryBlue whitespace-nowrap text-[14px] md:text-base rounded-[2px] py-[10px] md:py-[12px] px-[12px] md:px-[24px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out font-[500] text-white flex items-center justify-center " +
                    poppinsfont
                  }
                >
                  Buy Now
                </Link>

                <div>
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className={
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:border-[#3B3B3B] border border-transparent transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div>
              <div className="xl:flex items-start justify-center hidden relative group">
                <Image
                  src="/images/hero/home-main.png"
                  width={2000}
                  height={2000}
                  className="z-[1] "
                  alt="guy showing best hosting"
                />
                <Link
                  href="cloud-hosting"
                  className={
                    " absolute hidden group-hover:flex top-7 left-7 hover:bg-white/20 transition-all duration-300 text-white px-4 py-1 rounded-3xl border z-[2] gap-2 " +
                    poppinsfont
                  }
                >
                  Buy Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-circle-arrow-right"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12h8" />
                    <path d="m12 16 4-4-4-4" />
                  </svg>
                </Link>
                <div
                  className={
                    "absolute flex flex-col gap-3 bottom-7 left-7 z-[2] " +
                    poppinsfont
                  }
                >
                  <h1 className="text-white font-semibold text-[24px] leading-[132%] ">
                    Get Premium Cloud Hosting <br /> for Just{" "}
                    <span className="text-[#00D790]"> Rs. 449/Month</span>
                  </h1>
                  <div className={" flex gap-[10px] text-xs " + poppinsfont}>
                    <div className="bg-[#404040] transition-all duration-500 cursor-pointer text-white rounded-3xl px-6 py-2">
                      Limitless Scalability
                    </div>
                    <div className="bg-[#404040] transition-all duration-500 cursor-pointer text-white rounded-3xl px-6 py-2">
                      Ironclad Security
                    </div>
                  </div>
                </div>
              </div>
              <div className="xl:flex items-start justify-center hidden relative">
                <Image
                  src="/images/hero/hero-main1.svg"
                  width={2000}
                  height={2000}
                  className="z-[1]"
                  alt="guy showing best hosting"
                />
              </div>
            </div>
          </div>
        </div>

        <TrustedBy />

        <div className="relative mt-[60px] flex items-center justify-center w-full z-[2]">
          <div className="absolute h-[2px] w-full bg-[#E3E3E3] z-[1]"></div>
          <div className="z-[2] bg-white text-black rounded-xl px-[24px] md:px-[56px] py-[40px] shadow border-[rgba(0,168,112,0.1)] border flex flex-col items-center w-full md:w-[75%] xl:w-[60%] max-w-[1000px]">
            <div className="flex w-full">
              <form method="post" action={actionQuery} className="flex w-full">
                <div className="flex relative w-full">
                  <span className="absolute -top-[5px] md:-top-[10px] left-6 bg-white px-2 text-[10px] md:text-[14px] text-[#1C3796]">
                    Search for your next Brand
                  </span>
                  <input
                    onChange={(e) => setDomain(e.target.value)}
                    type="text"
                    placeholder="eg. yourbusinessname"
                    className="border border-[#E3E3E3] w-full me-6 px-5 outline-none rounded-xl focus-within:border-2 transition-all duration-200 ease-in-out"
                    required
                  />
                </div>

                <button className="bg-primaryBlue text-white rounded-[16px] w-[168px] h-[52px] transition-all duration-200 ease-in-out hover:bg-secondaryBlue">
                  Search
                </button>
              </form>
            </div>
            <div class="mt-5 flex flex-row flex-wrap text-[#5F5F5F] w-full items-center justify-center">
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .com
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.1,599
                    <Script
                      strategy="afterInteractive"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.com&type=register&regperiod=1&format=1"
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .net
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.1,799
                    <Script
                      strategy="beforeInteractive"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.net&type=register&regperiod=1&format=1"
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .org
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.1,799
                    <Script
                      strategy="beforeInteractive"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.org&type=register&regperiod=1&format=1"
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4 mt-4 md:mt-0">
                <p class="font-bold leading-loose">
                  .xyz
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.249
                    <Script
                      strategy="beforeInteractive"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.xyz&type=register&regperiod=1&format=1"
                    ></Script>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {reference && <Ticker reference={reference} />}
    </>
  );
};

export default Hero;
