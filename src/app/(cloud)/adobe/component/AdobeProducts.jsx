"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

export default function AdobeProducts() {
  const [adobeProducts, setAdobeProducts] = useState({
    "creative-cloud-all-apps": {
      standard: {
        name: "Creative Cloud All Apps For Teams",
        price: 0,
        image: "/images/optimized/adobe/ccicon.png",
        buyLink:
          "https://myaccount.nestwebhost.com/store/adobe/creative-cloud-all-apps-for-teams?billingcycle=annually",
        description:
          "Full access to Adobe's creative apps, including Photoshop, Illustrator, and more.",
      },
    },
    "adobe-acrobat": {
      standard: {
        name: "Adobe Acrobat Standard For Teams",
        price: 0,
        image: "/images/optimized/adobe/acrobat.png",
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
        image: "/images/optimized/adobe/pr2.png",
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
        image: "/images/optimized/adobe/illustrator.png",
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
        image: "/images/optimized/adobe/indesign.png",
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
      const data = whmcsData?.products?.product;
      data?.forEach((item) => {
        // ... (Price mapping logic remains identical to your original code)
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
    <div id="plans" className="min-h-screen mb-12 py-[4rem] bg-[#F5F5F5]">
      <section className="container">
        <div className="mx-auto flex flex-col gap-4 items-center">
          <h2 className="text-center font-bold sm:font-bold text-[28px] leading-[115%] sm:text-4xl md:text-5xl sm:leading-[44px] mb-0">
            Choose your Adobe product
          </h2>
          <h3 className="text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-175 sm:mt-2">
            Choose Nepal's Most Reliable and Transparent Adobe Plan designed to
            empower business growth and website creativity .
          </h3>
        </div>

        {/* Toggle Buttons Section */}
        <div className="flex items-center justify-center w-full mt-7 md:mt-12 pb-3 md:pb-0 relative">
          <div className="flex bg-white rounded-[46px] px-1 py-1 font-normal text-[13px] md:text-[14px] relative items-center justify-center shadow-sm">
            <div
              className={`whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-medium md:font-bold ${Object.keys(viewStates).every(
                (key) => viewStates[key] === "standard",
              )
                ? "bg-[#274DEA] text-white"
                : "hover:bg-gray-100/75"
                }`}
              onClick={() => {
                const newViewStates = {};
                for (const key in viewStates) newViewStates[key] = "standard";
                setViewStates(newViewStates);
              }}
            >
              Standard
              <span className="text-[12px] md:text-[14.5px] font-[300] hidden md:flex text-center">
                Great for short-term use & quick solutions
              </span>
            </div>
            <div
              className={`whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-medium md:font-bold ${Object.keys(viewStates).every((key) =>
                adobeProducts[key].hasPro ? viewStates[key] === "pro" : true,
              )
                ? "bg-[#274DEA] text-white"
                : "hover:bg-gray-100/75"
                }`}
              onClick={() => {
                const newViewStates = {};
                for (const key in viewStates) {
                  newViewStates[key] = adobeProducts[key].hasPro
                    ? "pro"
                    : "standard";
                }
                setViewStates(newViewStates);
              }}
            >
              Professional
              <span className="text-[12px] md:text-[14.5px] font-[300] hidden md:flex text-center">
                Ideal for long-term use & advanced features
              </span>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {Object.keys(adobeProducts).map((product, index) => (
            <div key={product} className="flex flex-col h-full">
              <div className="bg-white border border-gray-200/75 rounded-xl flex flex-col w-full relative h-full p-10 transition-all hover:shadow-md">
                {viewStates[product] === "pro" && (
                  <span className="absolute top-4 right-4 bg-[#274DEA] text-white text-[10px] font-bold px-3 py-1 uppercase rounded-full z-[3]">
                    Pro
                  </span>
                )}

                {/* 1. Image Section */}
                <div className="mb-6">
                  <Image
                    src={adobeProducts[product]["standard"].image}
                    alt={adobeProducts[product][viewStates[product]].name}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>

                {/* 2. Content Section (Flex-grow keeps button at bottom) */}
                <div className="flex flex-col ">
                  <p className="text-[16px] sm:text-[20px] font-bold text-gray-900 leading-tight">
                    {adobeProducts[product][viewStates[product]].name}
                  </p>
                  <p className="mt-3 text-[35px] font-bold text-gray-900">
                    Rs.
                    {" "}
                    {Math.ceil(
                      adobeProducts[product][viewStates[product]].price,
                    )}
                    <span className="text- text-black">
                      /yr
                    </span>
                  </p>
                  <p className="mt-4 leading-relaxed text-sm sm:text-lg text-black sm:w-sm">
                    {adobeProducts[product][viewStates[product]].description}
                  </p>
                </div>

                {/* 3. Button Section */}
                <div className="mt-[25px] pt-2 border-t border-gray-50">
                  <Link
                    href={adobeProducts[product][viewStates[product]].buyLink}
                    className="rounded-full bg-[#274DEA] px-6 py-4 justify-center items-center text-white transition-all hover:bg-blue-700 font-medium text-sm"
                    aria-label={`Buy now for ${product}`}
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
