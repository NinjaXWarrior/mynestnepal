"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Showcase from "@/components/reusables/domains/Showcase";
import { Search } from "lucide-react";
import { Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Hero() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    if (window.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  return (
    <section
      class="px-4 lg:px-12 bg-gradient-to-r from-primaryBlue to-primaryBlue text-white bg-contain bg-right bg-no-repeat relative"
      id="hero"
    >
      <Image
        src="/images/domains/hi1.png"
        alt="hero"
        width={100}
        height={100}
        className="absolute hidden md:block left-20 top-20"
      />
      <Image
        src="/images/domains/hi2.png"
        alt="hero"
        width={75}
        height={75}
        className="absolute hidden md:block right-20 top-20"
      />
      <Image
        src="/images/domains/hi3.png"
        alt="hero"
        width={75}
        height={75}
        className="absolute hidden md:block left-40 bottom-20"
      />
      <Image
        src="/images/domains/hi4.png"
        alt="hero"
        width={75}
        height={75}
        className="absolute hidden md:block right-40 bottom-20 opacity-20"
      />
      <div class="container mx-auto flex flex-col items-center py-20 gap-5 text-center">
        <h1 class={"text-4xl md:text-5xl font-extrabold " + sourceserifprofont}>
          Choose a Best Name for your Business.
        </h1>
        <span class={"text-[16px] md:text-lg " + poppinsfont}>
          Register your Domain at Nepal's No.1 Domain Registrar & Get your
          Business online Today with our Web Hosting Plans.
        </span>
        <form
          id="check"
          method="post"
          action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
          class="flex gap-4 w-full md:w-[75%]"
        >
          <input
            type="text"
            class="rounded-[2px] flex-1 bg-gray-100 px-5 py-3 outline-none border-gray-50 border-2 text-black"
            placeholder="Example: mynewventure.com"
            name="query"
            required
          />
          <button
            type="submit"
            class="rounded-[2px] px-5 md:px-12 uppercase font-medium bg-[#111111] text-white w-fit"
          >
            {isMobile ? <Search size={20} /> : "Search"}
          </button>
        </form>
        <div class="domain-showcase grid grid-cols-3 lg:grid-cols-6 gap-5">
          <Showcase name=".com" oldPrice="1899" price="1499" />
          <Showcase name=".net" oldPrice="1899" price="1799" />
          <Showcase name=".org" oldPrice="2000" price="1799" />
          <Showcase name=".xyz" oldPrice="400" price="300" />
          <Showcase name=".biz" oldPrice="999" price="799" />
          <Showcase name=".info" oldPrice="999" price="799" />
        </div>
        <div class="flex gap-10 mt-2">
          {/* <div class="icon opacity-60">
            <svg
              width="60"
              height="60"
              viewBox="0 0 73 73"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.6" clip-path="url(#clip0_219_3445)">
                <path
                  d="M44.2002 27.9453C37.2818 27.9453 31.6533 33.5738 31.6533 40.4922C31.6533 47.4106 37.2818 53.0391 44.2002 53.0391C51.1186 53.0391 56.7471 47.4106 56.7471 40.4922C56.7471 33.5738 51.1186 27.9453 44.2002 27.9453ZM44.2002 50.1875C38.8541 50.1875 34.5049 45.8383 34.5049 40.4922C34.5049 35.1461 38.8541 30.7969 44.2002 30.7969C49.5463 30.7969 53.8955 35.1461 53.8955 40.4922C53.8955 45.8383 49.5463 50.1875 44.2002 50.1875Z"
                  fill="white"
                ></path>
                <path
                  d="M44.2002 34.0767C43.4127 34.0767 42.7744 34.715 42.7744 35.5025C42.7744 36.29 43.4127 36.9283 44.2002 36.9283C46.1651 36.9283 47.7641 38.5273 47.7641 40.4922C47.7641 41.2797 48.4024 41.918 49.1899 41.918C49.9774 41.918 50.6157 41.2797 50.6157 40.4922C50.6157 36.9545 47.7379 34.0767 44.2002 34.0767Z"
                  fill="white"
                ></path>
                <path
                  d="M8.789 14.7429C8.42699 14.0439 7.56706 13.7705 6.86754 14.1319C6.16801 14.4939 5.89455 15.3544 6.25657 16.054L10.0945 23.468C10.3429 23.9481 10.8452 24.2416 11.3821 24.2383C11.9224 24.2299 12.4119 23.9169 12.6459 23.4296L14.9694 18.592L17.493 23.468C17.7386 23.9414 18.227 24.2383 18.7594 24.2383H18.7806C19.3214 24.2299 19.8104 23.9169 20.0449 23.4296L23.6054 16.0155C23.9463 15.306 23.6472 14.4538 22.9377 14.113C22.2275 13.7721 21.376 14.0712 21.0351 14.7813L18.7115 19.619L16.1875 14.7429C15.9391 14.2628 15.4378 13.9682 14.9004 13.9726C14.3596 13.981 13.87 14.294 13.6361 14.7813L11.3131 19.619L8.789 14.7429Z"
                  fill="white"
                ></path>
                <path
                  d="M17.9629 6.84375C18.3383 6.84375 18.7059 6.69115 18.971 6.42604C19.2366 6.16093 19.3887 5.79279 19.3887 5.41797C19.3887 5.04314 19.2366 4.675 18.971 4.4099C18.7059 4.14479 18.3383 3.99219 17.9629 3.99219C17.5881 3.99219 17.2205 4.14479 16.9554 4.4099C16.6897 4.675 16.5371 5.04314 16.5371 5.41797C16.5371 5.79279 16.6897 6.16093 16.9554 6.42604C17.2205 6.69115 17.5881 6.84375 17.9629 6.84375Z"
                  fill="white"
                ></path>
                <path
                  d="M73 28.5156V9.69531C73 6.5508 70.4414 3.99219 67.2969 3.99219H23.9515C23.1645 3.99219 22.5257 4.63045 22.5257 5.41797C22.5257 6.20549 23.1645 6.84375 23.9515 6.84375H67.2969C68.8691 6.84375 70.1484 8.12305 70.1484 9.69531V28.5156C70.1484 30.0879 68.8691 31.3672 67.2969 31.3672H60.4531C60.4119 31.3672 60.3718 31.37 60.3317 31.3733C58.1312 27.4959 54.574 24.4861 50.3095 22.993L52.4231 18.5925L54.9472 23.468C55.1922 23.942 55.6807 24.2383 56.2131 24.2383H56.2348C56.7751 24.2299 57.2646 23.9169 57.4985 23.4296L61.0591 16.0155C61.3999 15.306 61.1009 14.4544 60.3913 14.1136C59.6818 13.7722 58.8296 14.0712 58.4888 14.7813L56.1658 19.619L53.6417 14.7429C53.3933 14.2628 52.8926 13.9682 52.354 13.9732C51.8132 13.981 51.3242 14.294 51.0903 14.7813L48.7667 19.619L46.2432 14.7429C45.8812 14.0439 45.0207 13.7705 44.3212 14.1325C43.6217 14.4945 43.3488 15.3544 43.7102 16.054L46.8659 22.1497C45.9954 22.0239 45.1054 21.957 44.2003 21.957C42.4476 21.957 40.7506 22.2021 39.1422 22.6588L42.3329 16.0155C42.6737 15.306 42.3747 14.4544 41.6646 14.1136C40.955 13.7722 40.1029 14.0712 39.7626 14.7813L37.439 19.619L34.9149 14.7429C34.6665 14.2628 34.1681 13.9682 33.6273 13.9732C33.087 13.981 32.5975 14.294 32.3636 14.7813L30.0405 19.619L27.5165 14.7429C27.1544 14.0439 26.2945 13.7705 25.595 14.1325C24.8955 14.4945 24.622 15.3544 24.984 16.054L28.8219 23.468C29.0703 23.9481 29.5705 24.2416 30.1096 24.2383C30.6498 24.2299 31.1394 23.9169 31.3733 23.4296L33.6969 18.5925L36.2204 23.468C36.2627 23.5499 36.3145 23.624 36.3708 23.6947C32.8743 25.331 29.9693 28.0266 28.0717 31.3672H5.70312C4.13087 31.3672 2.85156 30.0879 2.85156 28.5156V9.69531C2.85156 8.12305 4.13087 6.84375 5.70312 6.84375H11.5477C12.3352 6.84375 12.9735 6.20549 12.9735 5.41797C12.9735 4.63045 12.3352 3.99219 11.5477 3.99219H5.70312C2.55861 3.99219 0 6.5508 0 9.69531V28.5156C0 31.6607 2.55861 34.2188 5.70312 34.2188H26.7585C26.0511 36.1792 25.6646 38.2911 25.6646 40.4922C25.6646 50.7127 33.9793 59.0274 44.1998 59.0274C47.5582 59.0274 50.711 58.1296 53.4306 56.5612L64.7466 67.8772C65.689 68.8196 66.9271 69.2907 68.1652 69.2907C69.4032 69.2907 70.6413 68.8196 71.5837 67.8772C73.4689 65.992 73.4689 62.9249 71.5837 61.0396L67.1376 56.5935C66.5806 56.0371 65.6778 56.0365 65.1214 56.5935C64.5645 57.1504 64.5645 58.0527 65.1214 58.6096L69.5675 63.0563C70.3406 63.8293 70.3406 65.0875 69.5675 65.8611C68.7945 66.6341 67.5364 66.6341 66.7633 65.8611L55.8221 54.9193C60.0349 51.5192 62.7349 46.3156 62.7349 40.4922C62.7349 38.2911 62.3484 36.1792 61.6411 34.2188H67.2969C70.4419 34.2188 73 31.6601 73 28.5156ZM44.1998 56.1758C35.5521 56.1758 28.5162 49.1399 28.5162 40.4922C28.5162 31.8445 35.5521 24.8086 44.1998 24.8086C52.8475 24.8086 59.8834 31.8445 59.8834 40.4922C59.8834 49.1399 52.848 56.1758 44.1998 56.1758Z"
                  fill="white"
                ></path>
                <path
                  d="M61.739 53.2117C61.4739 53.4768 61.3213 53.8444 61.3213 54.2198C61.3213 54.5946 61.4739 54.9622 61.739 55.2279C62.0058 55.493 62.3722 55.6456 62.7471 55.6456C63.1219 55.6456 63.49 55.493 63.7551 55.2279C64.0219 54.9622 64.1729 54.5946 64.1729 54.2198C64.1729 53.8444 64.0219 53.4768 63.7551 53.2117C63.49 52.9466 63.1236 52.794 62.7471 52.794C62.3722 52.794 62.0041 52.9466 61.739 53.2117Z"
                  fill="white"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_219_3445">
                  <rect width="73" height="73" fill="white"></rect>
                </clipPath>
              </defs>
            </svg>
          </div> */}
          {/* <div class="right flex justify-between py-3 flex-col items-center text-md gap-">
            <span class="font-semibold">Domain Registration in Nepal</span>
            <span class="flex gap-2 text-xs">
              <span>Already bought a domain?</span>
              <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
                <span class="underline">Transfer it</span>
              </Link>
            </span>
          </div> */}
          <div
            className={
              "font-[400] text-[16px] flex items-center justify-center gap-3 " +
              poppinsfont
            }
          >
            <Globe size={24} className="inline-block" />
            Already have an Domain?{" "}
            <Link
              href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
              className="underline"
            >
              Transfer it
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
