"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
// import Image from "next/image";
// import { poppinsfont } from "@/components/font/poppins";
// import { montserratfont } from "@/components/font/montserrat";
// import { dmsansfont } from "@/components/font/dmsans";
// import Header from "@/components/layout/header/Header";
// import Footer from "@/components/layout/footer";

// export const metadata = {
//   metadataBase: new URL("https://nestnepal.com/"),

//   title: "HTTP 404 Error - Page Missing | Nest Nepal",
//   keywords:
//     "nest nepal, nest nepal 404 page, 404 page noindex, 404 page robots tag, 404 page canonical tag, HTTP 404, broken link, dead link, missing page, redirect 404, soft 404, 404 error page, page not found, error 404, 404 page design, 404 page SEO, http code 404​, http error 404​, http 404 not found, http status 404, 404 error page html, error 404 google, http error 404 the requested resource is not found, http error code 404, http status 404 error, http status 404 not found, http status code 404, error 404 not found, wordpress error 404, error 404 page not found, remote server returned an error 404, 404 page not found nginx, wordpress login not found, page not found, requested page not found, the page you requested was not found, 404 error page design, nest nepal homepage, nest nepal services, nest nepal contact us, nest nepal support, nest nepal blog, nest nepal about us, nest nepal FAQs, nest nepal login, nest nepal client portal",
//   description:
//     "Sorry, this page isn’t available. Visit our homepage, explore our services, or contact support to find what you need.",
//   alternates: {
//     canonical: "not-found/",
//   },

//   openGraph: {
//     title: "HTTP 404 Error - Page Missing | Nest Nepal",
//     description:
//       "Sorry, this page isn’t available. Visit our homepage, explore our services, or contact support to find what you need.",
//     images:
//       "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
//     url: "not-found/",
//   },
// };

export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    const handleRouteChange = () => {
      router.push("/");
    };

    handleRouteChange();
  }, []);

  return (
    <>
     
    </>
  );
}
