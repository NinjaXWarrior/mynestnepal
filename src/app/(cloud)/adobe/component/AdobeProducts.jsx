"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import whmcsData from "../../../../../data/whmcs.json";
import { useState } from "react";
import { useMemo } from "react";

export default function AdobeProducts() {
  const [adobeProducts, setAdobeProducts] = useState({
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Lightroom",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l1.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe After Effects",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l2.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Illustrator",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l3.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Lightroom (Alt)",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l4.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Photoshop",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l5.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Acrobat Pro",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l6.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs.",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe After Effects",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l7.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
    "adobe-acrobat-pro-for-teams": {
      name: "Adobe Premiere Pro",
      price: "Rs.2100/mo",
      image: "/images/cloud-hosting/adobeplan/l8.svg",
      description:
        "Create, edit, sign, and manage your PDFs — quickly, easily, anywhere. Create, edit, sign, and manage your PDFs",
    },
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      // https://myaccount.nestwebhost.com/store/adobe/adobe-acrobat-pro-for-teams?billingcycle=annually
      data.map((item) => {
        if (item.slug === "adobe-acrobat-pro-for-teams") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-essential": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-plus": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-pro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-ultimate": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div className="container min-h-screen my-12">
      <h1
        className={
          "text-4xl font-bold leading-[48px] text-center mb-4 " + montserratfont
        }
      >
        Choose Your <span className="text-[#77362C]">Adobe</span> Product
      </h1>
      <p
        className={
          "text-center text-[#393939] leading-[27px] text-lg mb-12 " +
          poppinsfont
        }
      >
        Product to Elevate and Empower Every Aspect of Your Online Presence
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {/* {adobeProducts.map((product, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200/75 rounded-lg flex flex-col justify-between w-full"
          >
            <div className="p-2">
              <div className="min-h-44 max-h-44 flex items-center justify-center w-full relative rounded-md overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  objectFit="cover"
                />
              </div>
            </div>

            <div className="px-4 py-3">
              <h2 className={"text-xl font-semibold leading-7 " + poppinsfont}>
                {product.name}
              </h2>
              <p
                className={
                  "mt-2 text-3xl font-medium leading-10 " + poppinsfont
                }
              >
                {product.price}
              </p>
              <p className={"mt-3 leading-6 text-sm " + dmsansfont}>
                {product.description}
              </p>
            </div>

            <div className="flex justify-end items-center border-t border-t-gray-200/75 m-2">
              <button className="border rounded-md border-[#000000] flex px-4 py-2 justify-between items-center mt-2 hover:bg-black hover:text-white transition-all ease-in-out duration-300">
                <ShoppingCart size={18} />
                <span
                  className={"font-[500] text-sm leading-5 pl-2 " + dmsansfont}
                >
                  Buy Now
                </span>
              </button>
            </div>
          </div>
        ))} */}
      </div>
    </div>
  );
}
