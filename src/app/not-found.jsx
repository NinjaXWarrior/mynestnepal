"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "HTTP 404 Error - Page Missing | Nest Nepal",
  keywords:
    "nest nepal, nest nepal 404 page, 404 page noindex, 404 page robots tag, 404 page canonical tag, HTTP 404, broken link, dead link, missing page, redirect 404, soft 404, 404 error page, page not found, error 404, 404 page design, 404 page SEO, http code 404​, http error 404​, http 404 not found, http status 404, 404 error page html, error 404 google, http error 404 the requested resource is not found, http error code 404, http status 404 error, http status 404 not found, http status code 404, error 404 not found, wordpress error 404, error 404 page not found, remote server returned an error 404, 404 page not found nginx, wordpress login not found, page not found, requested page not found, the page you requested was not found, 404 error page design, nest nepal homepage, nest nepal services, nest nepal contact us, nest nepal support, nest nepal blog, nest nepal about us, nest nepal FAQs, nest nepal login, nest nepal client portal",
  description:
    "Sorry, this page isn’t available. Visit our homepage, explore our services, or contact support to find what you need.",
  alternates: {
    canonical: "not-found/",
  },

  openGraph: {
    title: "HTTP 404 Error - Page Missing | Nest Nepal",
    description:
      "Sorry, this page isn’t available. Visit our homepage, explore our services, or contact support to find what you need.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "not-found/",
  },
};

export default function NotFound() {
  const router = useRouter();
  // useEffect(() => {
  //   const handleRouteChange = () => {
  //     router.push("/");
  //   };

  //   handleRouteChange();
  // }, []);

  return (
    <>
      <Header />
      <div className="relative py-12">
        <div className="absolute bottom-0 left-0 z-[-1]">
          <Image
            src="/images/optimized/not-found/shadow1.png"
            alt="shadow1"
            width={600}
            height={600}
            className=""
          />
        </div>
        <div className="absolute top-0 right-0 z-[-1]">
          <Image
            src="/images/optimized/not-found/shadow2.png"
            alt="shadow2"
            width={600}
            height={600}
            className=""
          />
        </div>
        <div className="container grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/not-found/not-found.png"
              alt="404 Illustration"
              width={1500}
              height={1000}
              className=""
            />
          </div>
          {/* Right Side - Text */}
          <div className="flex flex-col items-center justify-center w-full text-center">
            <h1
              className={
                "text-[150px] lg:text-[200px] font-[800] bg-[linear-gradient(183.1deg,_#5495F1_8.16%,_#2649F0_79.94%)] bg-clip-text text-transparent leading-none " +
                poppinsfont
              }
            >
              4<span className="text-[#5265AE]">0</span>4
            </h1>
            <p
              className={
                "text-xl md:text-2xl lg:text-3xl font-[500] text-[#6E82B7] max-w-xl " +
                montserratfont
              }
            >
              Oops... The page you were looking for doesn’t exist. Visit our
              homepage or search.
            </p>
            <button
              onClick={() => router.push("/")}
              className={
                "bg-[linear-gradient(90deg,_#2447EF_0%,_#4868FF_100%)] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-lg px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap mt-4 " +
                dmsansfont
              }
            >
              Back to homepage
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
