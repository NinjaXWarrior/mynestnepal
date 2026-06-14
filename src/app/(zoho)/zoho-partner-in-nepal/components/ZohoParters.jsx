"use client";
import React from "react";
import ZOHO_PRODUCTS from "./zoho_products.json"

export default function ZohoProductsSection() {
  const [showAll, setShowAll] = React.useState(false);
  // Mock data representing the grid items
  const products = ZOHO_PRODUCTS

  // Tripling the array to match your 3-row layout structure in the image
  const allProducts = [...products];

  return (
    <section
      id="all-products"
      className=" py-16 sm:pb-0   sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-[#FFDA99] to-[#FFF2E0]"
    >
      <div className="container  mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl">
          Featured Zoho Products
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Access a wide range of Zoho applications that help businesses handle
          sales, support, finance, and collaboration in one connected ecosystem.
        </p>

        {/* Product Cards Grid */}
        <div className="mt-14 grid grid-cols-2 lg:flex gap-2 sm:gap-8 items-center justify-center  flex-wrap">
          {allProducts.map((product, index) => {
            // Mobile (< sm): Show 4 rows (0-13), rows 3-4 (index 7-13) faded, rest hidden
            // Desktop (>= sm): Show 3 rows (0-20), row 3 (index 14-20) faded, rest hidden
            const isMobileRow3_4 = index >= 6 && index < 14; // Mobile rows 3-4 (faded on mobile)
            const isDesktopRow3 = index >= 14 && index < 20; // Desktop row 3 (faded on desktop)
            const hiddenOnMobile = !showAll && index >= 10; // Hide after row 4 on mobile
            const hiddenOnDesktop = !showAll && index >= 20; // Hide after row 3 on desktop

            return (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-b-2xl p-2 aspect-square! sm:aspect-auto sm:p-5 w-full  sm:size-40 flex flex-col items-center justify-center group transition-shadow duration-200 cursor-pointer ${
                    !showAll && isMobileRow3_4 ? "opacity-40 sm:opacity-100" : ""
                  } ${
                    !showAll && isDesktopRow3 ? "sm:opacity-40" : ""
                  } ${
                    hiddenOnMobile ? "hidden sm:flex" : ""
                  } ${
                    hiddenOnDesktop ? "sm:hidden" : ""
                  }`}
                >
                  <div className="absolute inset-0 ">
                    <div className="bg-white border border-gray-100 group-hover:translate-y-[35%] transition-all duration-300 rounded-2xl overflow-hidden w-full aspect-square! sm:aspect-auto sm:size-40"></div>
                  </div>
                  <div className="relative z-10 flex flex-col items-center ">
                    <div className="mb-4">
                      <img src={product.image_url} alt={product.name} width={50} height={50} className="size-12"/>
                    </div>
                    <span className="text-lg sm:text-lg font-semibold text-gray-700 tracking-wide  transition-all duration-300 group-hover:translate-y-3 ">
                      {product.name}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Action Button */}
        <div className="mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center justify-center px-6 py-2.5 border border-blue-500 text-blue-600 font-medium  rounded-lg hover:bg-blue-50 transition-colors duration-200 focus:outline-none "
          >
            {showAll ? "Show Less" : "Show All Products"}
          </button>
        </div>
      </div>
    </section>
  );
}
