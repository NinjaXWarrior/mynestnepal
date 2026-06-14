import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function CTA() {
  return (
    <section className="container bg-[linear-gradient(358deg,#FFF_-53.78%,#FFF_-20.69%,#E3E2FE_-4.15%,#C7C5FD_-0.84%,rgba(154,103,250,0.60)_2.47%,rgba(96,90,210,0.80)_15.71%,#264CAB_38.88%,#132864_62.04%,#00031D_95.13%,#00031D_277.14%)] sm:rounded-[30px] py-12  sm:px-12 my-16 lg:my-20  grid lg:grid-cols-2 items-center gap-8 xl:gap-16 2xl:gap-20">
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
            Learn More
          </button>
        </Link>
      </div>
    </section>
  )
}
