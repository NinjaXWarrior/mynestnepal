"use client";

import Image from "next/image";
import Link from "next/link";
import azureData from "@/data/microsoft-azure.json";

const { tag, title, gradient, featured, items } = azureData.products_section;

const ProductsAndServices = () => {
  return (
    <section
      className="w-full py-16 pt-4 px-4 bg-cover relative bg-center bg-no-repeat"
    >
      <div className="absolute inset-0">
        <Image
          src="/revamp/microsoft-azure/azuregradient.png"
          fill
          alt="Background"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-[#F1FAF9] via-transparent"></div>

      <div className="container relative z-20 mx-auto">
        {/* Tag */}
        <span className="inline-block text-sm text-[#444] bg-[#0078D436] rounded-full px-4 py-1 mb-4">
          {tag}
        </span>

        {/* Title */}
        <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[120%] text-[#0a0a0a] mb-10">
          {title}
        </h2>

        {/* Outer Grid Framework */}
        {/* Fixed: Kept standard 2-column format on md layouts so left card sits comfortably next to the main grid wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 items-stretch">

          {/* Featured card */}
          <div className="relative rounded-2xl overflow-hidden min-h-125">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-[28px] font-medium mb-2">{featured.title}</h3>
              <p className="text-sm text-[#DCEEF8] mb-4 leading-relaxed">
                {featured.description}
              </p>
              <Link
                href={featured.btn_link}
                className="inline-block bg-[#B3DAF0] text-[#0E1726] text-sm font-medium px-5 py-2 rounded-lg transition"
              >
                {featured.btn_text}
              </Link>
            </div>
          </div>

          {/* Items grid container */}
          {/* Changed: Replaced 'contents' with md:max-lg:grid-cols-2. 
              The first 4 elements stack 2x2. The last two items automatically occupy the third row and 
              split the entire grid container width 50/50.
          */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:max-lg:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-stretch">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#e5e7eb] hover:shadow-md transition-shadow duration-200 flex flex-col gap-3 h-full justify-start"
              >
                <div className="w-11 h-11 relative shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={45}
                    height={45}
                    className="object-contain p-1.5 border border-gray-100 rounded-md"
                  />
                </div>
                <h4 className="text-xl font-bold text-[#0E1726] leading-[130%]">
                  {item.title}
                </h4>
                <p className="text-base text-[#17253D] leading-[150%]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductsAndServices;