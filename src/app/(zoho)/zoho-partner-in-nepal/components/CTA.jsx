import Image from 'next/image'
import React from 'react'

export default function CTA() {
  return (
    <section className="container zoom-cta-gradient rounded-[30px] py-12  my-16 lg:my-20  grid lg:grid-cols-2 items-center gap-8 xl:gap-16 2xl:gap-20">
      <div className="">
        <Image
            src="/revamp/zoho/products.webp"
            alt="Zoom CTA"
            width={800}
            height={500}
            className="w-full h-full object-contain"
          />
      </div>
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-white! tracking-tight">
          Ready to Zoom?
        </h2>
        <p className="text-white text-sm md:text-base leading-relaxed">
          Experience the power of seamless communication and collaboration with our Zoom services. Whether you're a small business, a large enterprise, or an individual, we have the perfect Zoom solution for you. Join us today and elevate your virtual meetings to new heights!
        </p>
        <button className="self-start rounded-sm bg-[#0B5CFF] hover:bg-[#0B5CFF] text-[#2a1b15] font-semibold px-7 py-2.5 text-sm transition-colors duration-200 shadow-sm text-white">
          Get Started
        </button>
      </div>
    </section>
  )
}
