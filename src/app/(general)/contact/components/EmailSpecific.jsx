import Image from 'next/image';
import React from 'react';

export default function ContactOffices() {
  return (
    <section className="container mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h3 className=" font-medium text-[#282828] tracking-wider uppercase mb-1">
          Contact Press, Media and Legal
        </h3>
        <h1 className="text-[#282828]">
          Email specific programs & offices.
        </h1>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

        {/* Left Column - Affiliate Program Card */}
        <div className="bg-gray-50 rounded-[2rem] p-8 md:p-12 flex flex-col justify-between h-full">

          <Image
            width={400}
            height={400}
            src="/revamp/contact/peeps.webp"
            alt="Affiliate Program Illustration"
            className="w-full h-auto object-contain mb-6 md:mb-8"
          />

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Affiliate Program
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              For any questions about our affiliate program, please<br className="hidden md:block" />
              email: <a href="mailto:affiliates@nestnepal.com" className="text-blue-600 underline hover:text-blue-800 transition-colors">affiliates@nestnepal.com</a>
            </p>
          </div>
        </div>

        {/* Right Column - Stacked Cards */}
        <div className="flex flex-col gap-6">

          {/* Top Right - Press & Media */}
          <div className="bg-[#f0f4ff] rounded-[2rem] p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 h-full">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Press & Media
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                If you're a member of the press or have<br className="hidden md:block" />
                media related questions, please<br className="hidden md:block" />
                email: <a href="mailto:press@nestnepal.com" className="text-blue-600 underline hover:text-blue-800 transition-colors">press@nestnepal.com</a>
              </p>
            </div>
            <Image
            width={200}
            height={200}
            src="/revamp/contact/mic.webp"
            alt="Affiliate Program Illustration"
            className=""
          />
          </div>

          {/* Bottom Right - Legal Acts */}
          <div className="bg-[#fff6e5] rounded-[2rem] p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 h-full">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Legal Acts
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Please review our <a href="#" className="text-blue-600 underline hover:text-blue-800 transition-colors">terms of service</a>. For<br className="hidden md:block" />
                all other legal questions<br className="hidden md:block" />
                email: <a href="mailto:legal@nestnepal.com" className="text-blue-600 underline hover:text-blue-800 transition-colors">legal@nestnepal.com</a>
              </p>
            </div>
            <Image
           width={280}
            height={200}
            src="/revamp/contact/law.webp"
            alt="Affiliate Program Illustration"
            className=""
          />
          </div>

        </div>
      </div>
    </section>
  );
}