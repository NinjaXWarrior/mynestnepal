import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function ServicesSection() {
  return (
    <section className=" py-12 px-4 sm:px-6 lg:px-8 text-center  flex flex-col justify-center items-center ">

      {/* Badge */}
      <span className="inline-block bg-[#0067FF24]  text-sm font-semibold px-4 py-1.5 rounded-full mb-4  ">
        Our Services
      </span>

      {/* Headings */}
      <h2 className="text-4xl sm:text-[40px]! font-medium! tracking-tight text-slate-900 mb-4">
        What Services Do We Provide?

      </h2>
      <p className="text-[#1C1C1C] font-medium max-w-4xl mx-auto sm:text-lg mb-16 leading-relaxed">
        Collaborate effortlessly and safely run applications on scalable, advanced cloud infrastructure.       </p>

      {/* Cards Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">

        {/* Card 1: Google Workspace */}
        <div className="bg-white rounded-3xl p-4  border border-slate-200 flex flex-col justify-between text-left">
          {/* Top Floating App Icons Canvas */}
          <div className="relative mb-4">
            <Image
              src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783045/Frame_2147233027-1_hw9br3.webp"}
              alt='service '
              height={600}
              width={600}
            />

          </div>

          {/* Card Meta Content */}
          <div className="px-3 flex-grow flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-medium text-zinc-700 mb-4 tracking-tight">
                <span className="font-medium text-blue-600">G</span>
                <span className="font-medium text-red-500">o</span>
                <span className="font-medium text-yellow-500">o</span>
                <span className="font-medium text-blue-500">g</span>
                <span className="font-medium text-green-500">l</span>
                <span className="font-medium text-red-500">e</span> Workspace
              </h3>
              <p className="text-[#242424] font-medium text-sm sm:text-base leading-relaxed mb-6">
                Get custom business Gmail, secure Drive storage, Meet, and real-time tools like Docs and Sheets, enhanced with Gemini AI to help your team collaborate effortlessly from anywhere .

              </p>
            </div>

            <Link href={"/g-suite"}>
              <HoverButton className="inline-flex items-center justify-between w-fit px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm  transition-colors group">
                Learn More
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </HoverButton>
            </Link>
          </div>
        </div>

        {/* Card 2: Google Cloud */}
        <div className="bg-white rounded-3xl p-4  border border-slate-200  flex flex-col justify-between text-left">
          {/* Top Floating App Icons Canvas */}
          <div className="relative mb-4">
            <Image
              src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781782892/Frame_2147233027_aw0u9n.webp"}
              alt='service '
              height={600}
              width={600}
            />

          </div>

          {/* Card Meta Content */}
          <div className="px-3 flex-grow flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-medium  mb-4 tracking-tight">
                <span className="font-medium text-blue-600">G</span>
                <span className="font-medium text-red-500">o</span>
                <span className="font-medium text-yellow-500">o</span>
                <span className="font-medium text-blue-500">g</span>
                <span className="font-medium text-green-500">l</span>
                <span className="font-medium text-red-500">e</span> Cloud Console
              </h3>
              <p className="text-[#242424] font-medium text-sm sm:text-base leading-relaxed mb-6">
                Run and scale your applications safely using Google's advanced cloud infrastructure, featuring an easy-to-use cloud console for setting up virtual servers and databases.


              </p>
            </div>

            <Link href={"/google-cloud"}>
              <HoverButton className="inline-flex items-center justify-between w-fit px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm  transition-colors group">
                Learn More
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </HoverButton>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}