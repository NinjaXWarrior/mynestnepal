"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import whmcsData from "../../../../../data/whmcs.json";
import { useState } from "react";
import { useMemo } from "react";
import Link from "next/link";

export default function AdobeProducts() {
  const [adobeProducts, setAdobeProducts] = useState({
    "adobe-acrobat": {
      standard: {
        name: "Adobe Acrobat Standard For Teams",
        price: 0,
        image: "/images/optimized/adobe/aa.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-acrobat-standard-for-teams?billingcycle=annually",
        description:
          "Create, edit, sign, and manage PDFs effortlessly across all devices.",
      },
      hasPro: true,
      pro: {
        name: "Adobe Acrobat Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/aapro.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-acrobat-pro-for-teams?billingcycle=annually",
        description:
          "Advanced PDF tools for editing, signing, and securing documents.",
      },
    },
    "adobe-premiere-pro": {
      standard: {
        name: "Adobe Premiere Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/pr.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-premiere-pro-for-teams?billingcycle=annually",
        description:
          "Industry-leading video editing software for film, TV, and web content.",
      },
      hasPro: true,
      pro: {
        name: "Adobe Premiere Pro - Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/prpro.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-premiere-pro-pro-for-teams?billingcycle=annually",
        description:
          "Professional video editing with advanced effects, color, and audio tools.",
      },
    },
    "adobe-photoshop": {
      standard: {
        name: "Adobe Photoshop For Teams",
        price: 0,
        image: "/images/optimized/adobe/ps.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-photoshop-for-teams?billingcycle=annually",
        description:
          "Powerful software for photo editing, digital art, and graphic design.",
      },
      hasPro: true,
      pro: {
        name: "Adobe Photoshop Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/pspro.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-photoshop-pro-for-teams?billingcycle=annually",
        description:
          "Advanced features for high-end design, retouching, and professional workflows.",
      },
    },
    "adobe-illustrator": {
      standard: {
        name: "Adobe Illustrator For Teams",
        price: 0,
        image: "/images/optimized/adobe/ai.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-illustrator-for-teams?billingcycle=annually",
        description:
          "Vector graphics software for creating logos, icons, and detailed illustrations.",
      },
      hasPro: true,
      pro: {
        name: "Adobe Illustrator Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/aipro.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-illustrator-pro-for-teams?billingcycle=annually",
        description:
          "Enhanced tools for precise vector design, typography, and professional artwork.",
      },
    },
    "adobe-indesign": {
      standard: {
        name: "Adobe InDesign For Teams",
        price: 0,
        image: "/images/optimized/adobe/id.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-indesign-for-teams?billingcycle=annually",
        description:
          "Industry-standard layout and page design software for print and digital media.",
      },
      hasPro: true,
      pro: {
        name: "Adobe InDesign Pro For Teams",
        price: 0,
        image: "/images/optimized/adobe/idpro.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/adobe-indesign-pro-for-teams?billingcycle=annually",
        description:
          "Advanced tools for professional publishing, interactive PDFs, and eBooks.",
      },
    },
    "creative-cloud-all-apps": {
      standard: {
        name: "Creative Cloud All Apps For Teams",
        price: 0,
        image: "/images/optimized/adobe/cc.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/creative-cloud-all-apps-for-teams?billingcycle=annually",
        description:
          "Full access to Adobe's creative apps, including Photoshop, Illustrator, and more.",
      },
    },
  });

  const [viewStates, setViewStates] = useState({
    "adobe-acrobat": "standard",
    "adobe-premiere-pro": "standard",
    "adobe-photoshop": "standard",
    "adobe-illustrator": "standard",
    "adobe-indesign": "standard",
    "creative-cloud-all-apps": "standard",
  });

  useMemo(() => {
    const getPrices = () => {
      const data = whmcsData.products.product;

      data.forEach((item) => {
        if (item.slug === "adobe-acrobat-standard-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-acrobat": {
              ...prev["adobe-acrobat"],
              standard: {
                ...prev["adobe-acrobat"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-acrobat-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-acrobat": {
              ...prev["adobe-acrobat"],
              pro: {
                ...prev["adobe-acrobat"].pro,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-premiere-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-premiere-pro": {
              ...prev["adobe-premiere-pro"],
              standard: {
                ...prev["adobe-premiere-pro"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-premiere-pro-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-premiere-pro": {
              ...prev["adobe-premiere-pro"],
              pro: {
                ...prev["adobe-premiere-pro"].pro,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-photoshop-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-photoshop": {
              ...prev["adobe-photoshop"],
              standard: {
                ...prev["adobe-photoshop"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-photoshop-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-photoshop": {
              ...prev["adobe-photoshop"],
              pro: {
                ...prev["adobe-photoshop"].pro,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-illustrator-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-illustrator": {
              ...prev["adobe-illustrator"],
              standard: {
                ...prev["adobe-illustrator"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-illustrator-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-illustrator": {
              ...prev["adobe-illustrator"],
              pro: {
                ...prev["adobe-illustrator"].pro,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-indesign-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-indesign": {
              ...prev["adobe-indesign"],
              standard: {
                ...prev["adobe-indesign"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "adobe-indesign-pro-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "adobe-indesign": {
              ...prev["adobe-indesign"],
              pro: {
                ...prev["adobe-indesign"].pro,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        } else if (item.slug === "creative-cloud-all-apps-for-teams") {
          setAdobeProducts((prev) => ({
            ...prev,
            "creative-cloud-all-apps": {
              ...prev["creative-cloud-all-apps"],
              standard: {
                ...prev["creative-cloud-all-apps"].standard,
                price: item.pricing.NPR.annually,
              },
            },
          }));
        }
      });
    };

    getPrices();
  }, []);

  return (
    <div id="plans" className="container min-h-screen my-12">
      <div className="mx-auto flex flex-col gap-4 items-center">
        <h2
          className={
            "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:leading-[44px] sm:items-center mb-0 " +
            poppinsfont
          }
          id="plans"
        >
          Choose your <span className="text-[#77362C]">Adobe</span> product
        </h2>
        <h3
          className={
            "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2 " +
            poppinsfont
          }
        >
          Tailored Plans to Elevate and Empower Every Aspect of Your Online
          Presence.
        </h3>
      </div>
      <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
        <div
          className={
            "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
            poppinsfont
          }
        >
          <div
            className={
              Object.keys(viewStates).every(
                (key) => viewStates[key] === "standard"
              )
                ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
            }
            onClick={() => {
              const newViewStates = {};
              for (const key in viewStates) {
                newViewStates[key] = "standard";
              }
              setViewStates(newViewStates);
            }}
          >
            Standard
            <span className="text-[14.5px] font-[300] hidden md:flex text-center">
              Great for short-term use & quick solutions
            </span>
          </div>
          <div
            className={
              Object.keys(viewStates).every((key) => {
                return adobeProducts[key].hasPro
                  ? viewStates[key] === "pro"
                  : true;
              })
                ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
            }
            onClick={() => {
              const newViewStates = {};
              for (const key in viewStates) {
                if (adobeProducts[key].hasPro) {
                  newViewStates[key] = "pro";
                } else {
                  newViewStates[key] = "standard";
                }
              }
              setViewStates(newViewStates);
            }}
          >
            Professional
            <span className="text-[14.5px] font-[300] hidden md:flex text-center">
              Ideal for long-term use & advanced features
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mt-12">
        {Object.keys(adobeProducts).map((product, index) => (
          <div key={product}>
            {index === 4 && <div className="w-full h-0 hidden lg:block" />}
            <div
              key={index}
              className="bg-white border border-gray-200/75 rounded-lg flex flex-col justify-between w-full"
            >
              <div className="p-2">
                <div className="flex items-center justify-center w-full relative rounded-md overflow-hidden">
                  <Image
                    src={adobeProducts[product][viewStates[product]].image}
                    alt={adobeProducts[product][viewStates[product]].name}
                    layout="responsive"
                    width={1000}
                    height={1000}
                    objectFit="cover"
                  />
                </div>
              </div>

              <div className="px-4 py-3">
                <p
                  className={
                    "text-xl font-semibold leading-7 md:max-w-[250px] " +
                    poppinsfont
                  }
                >
                  {adobeProducts[product][viewStates[product]].name}
                </p>
                <p
                  className={
                    "mt-2 text-3xl font-medium leading-10 " + poppinsfont
                  }
                >
                  Rs.
                  {Math.ceil(adobeProducts[product][viewStates[product]].price)}
                  /yr
                </p>
                <p className={"mt-3 leading-6 text-sm " + dmsansfont}>
                  {adobeProducts[product][viewStates[product]].description}
                </p>
              </div>

              <div className="flex justify-end items-center border-t border-t-gray-200/75 m-2">
                <Link
                  href={adobeProducts[product][viewStates[product]].buyLink}
                  className="border rounded-md border-[#000000] flex px-4 py-2 mt-2 justify-between items-center hover:bg-black hover:text-white transition-all ease-in-out duration-300"
                  aria-label={`Buy now for ${product}`}
                >
                  <ShoppingCart size={18} />
                  <span
                    className={
                      "font-[500] text-sm leading-5 pl-2 " + dmsansfont
                    }
                  >
                    Buy Now
                  </span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
