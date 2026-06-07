import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function CTA() {
  return (
    <section className="container zoom-cta-gradient rounded-[30px] py-12  px-12 my-16 lg:my-20  grid lg:grid-cols-2 items-center gap-8 xl:gap-16 2xl:gap-20">
      <div className="">
        <Image
            src="/revamp/zoho/products.webp"
            alt="Zoom CTA"
            width={800}
            height={500}
            className="w-full h-full object-contain"
          />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-bold text-white! tracking-tight">
          Your Trusted Zoom Partner 
        </h2>
        <p className="text-white text-sm mb-6 md:text-base leading-relaxed">
Nest Nepal helps businesses deploy, manage, and optimize Zoom services. Our team provides expert guidance, responsive support, and ongoing assistance to ensure your communication platform continues delivering value as your organization grows.
        </p>
        <Link href="https://myaccount.nestwebhost.com/">
        <button className="self-start rounded-sm bg-[#ffffff] text-[#000000] font-semibold px-7 py-2.5 text-sm transition-colors duration-200 shadow-sm ">
          Get Started
        </button>
        </Link>
      </div>
    </section>
  )
}
