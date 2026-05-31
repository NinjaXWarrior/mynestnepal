"use client";

import Image from "next/image";
import Link from "next/link";
import azureData from "@/data/microsoft-azure.json";

const { tag, title, gradient, featured, items } = azureData.products_section;

const ProductsAndServices = () => {
  return (
    <section
      className="w-full py-16 px-4"
      style={{ background: gradient }}
    >
      <div className="container mx-auto">
        {/* Tag */}
        <span className="inline-block text-sm text-[#444] border border-[#ccc] bg-white/70 rounded-full px-4 py-1 mb-4">
          {tag}
        </span>

        {/* Title */}
        <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[120%] text-[#0a0a0a] mb-10">
          {title}
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">

          {/* Featured card */}
          <div className="relative rounded-2xl overflow-hidden min-h-[500px] md:row-span-2">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">{featured.title}</h3>
              <p className="text-sm text-white/80 mb-4 leading-relaxed">
                {featured.description}
              </p>
              <Link
                href={featured.btn_link}
                className="inline-block bg-white text-black text-sm font-medium px-5 py-2 rounded-lg hover:bg-white/90 transition"
              >
                {featured.btn_text}
              </Link>
            </div>
          </div>

          {/* Items grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#e5e7eb] hover:shadow-md transition-shadow duration-200 flex flex-col gap-3"
              >
                <div className="w-9 h-9 relative">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <h4 className="text-[15px] font-semibold text-[#0a0a0a] leading-[130%]">
                  {item.title}
                </h4>
                <p className="text-[13px] text-[#444] leading-[150%]">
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