"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import HoverButton from '@/components/ui/HoverButton';
import Modal from '@/components/reusables/Modal';

const products = [
  { name: 'Foundry', imageSrc: '/revamp/microsoft-azure/icons/foundry.png' },
  { name: 'SalesIQ', imageSrc: '/revamp/microsoft-azure/icons/salesiq.png' },
  { name: 'Github', imageSrc: '/revamp/microsoft-azure/icons/github.png' },
  { name: 'Kube..', imageSrc: '/revamp/microsoft-azure/icons/kubernetics.png' },
  { name: 'Cosmos', imageSrc: '/revamp/microsoft-azure/icons/cosmos.png' },
  { name: 'Arc', imageSrc: '/revamp/microsoft-azure/icons/arch.png' },
  { name: 'Fabric', imageSrc: '/revamp/microsoft-azure/icons/fabric.png' },

  { name: 'SQL D.', imageSrc: '/revamp/microsoft-azure/icons/sqld.png' },
  { name: 'Postgre.', imageSrc: '/revamp/microsoft-azure/icons/mysqld.png' },
  { name: 'SQL D', imageSrc: '/revamp/microsoft-azure/icons/mysqld2.png' },
  { name: 'SalesIQ', imageSrc: '/revamp/microsoft-azure/icons/salesiq2.png' },
  { name: 'SQL VM', imageSrc: '/revamp/microsoft-azure/icons/sqlvm.png' },
  { name: 'MySql', imageSrc: '/revamp/microsoft-azure/icons/mysql.png' },
  { name: 'Linux', imageSrc: '/revamp/microsoft-azure/icons/monitor.png' },

  { name: 'SQL MI', imageSrc: '/revamp/microsoft-azure/icons/sqlmi.png' },
  { name: 'Oracle AI', imageSrc: '/revamp/microsoft-azure/icons/oracleai.png' },
  { name: 'SalesIQ', imageSrc: '/revamp/microsoft-azure/icons/copilot.png' },
  { name: 'AI Bot', imageSrc: '/revamp/microsoft-azure/icons/aibot.png' },
  { name: 'AI Sear.', imageSrc: '/revamp/microsoft-azure/icons/aisearch.png' },
  { name: 'Monit.', imageSrc: '/revamp/microsoft-azure/icons/monitor.png' },
  { name: 'Voice', imageSrc: '/revamp/microsoft-azure/icons/voice.png' },
];

export default function AzureProductsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      <section className="relative w-full py-16 px-4">
        <div className="absolute inset-0">
          <Image
            src="/revamp/microsoft-azure/azuregradient.png"
            fill
            alt="Background"
            className="object-cover"
            priority
          />
        </div>

        <div className="mx-auto relative z-10 container">

          {/* Header Section - Left Aligned on Mobile, Centered on SM+ */}
          <div className="text-left sm:text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#12141D] tracking-tight mb-4">
              Explore Azure Products
            </h2>
            <p className="text-[#202020] text-sm sm:text-lg max-w-3xl sm:mx-auto leading-relaxed">
              Access a global portfolio of cloud services including computing, analytics, and security to accelerate your digital transformation.
            </p>
          </div>

          {/* Products Grid - Left/Start Justification on Mobile, Centered on SM+ */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3 sm:gap-4 md:gap-6 mb-16 justify-items-start sm:justify-items-center">
            {products.map((product, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-between bg-white/80 backdrop-blur-xs rounded-2xl p-3 sm:p-4 w-full aspect-square max-w-[120px] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100/50 hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                <div className="flex-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={product.imageSrc}
                    alt={product.name}
                    width={36}
                    height={36}
                    className="object-contain sm:w-[40px] sm:h-[40px]"
                  />
                </div>
                {/* Text sizes scale up to text-lg for viewports above lg breakpoint */}
                <span className="text-xs sm:text-sm lg:text-lg font-medium text-[#00031F] text-center truncate w-full mt-2">
                  {product.name}
                </span>
              </div>
            ))}
          </div>

          {/* Call to Action Footer Banner - Left aligned content on Mobile, Row Layout on SM+ */}
          <div className="bg-white/90 backdrop-blur-xs rounded-2xl max-w-7xl p-5 sm:p-8 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.04)] border border-slate-100/80 mx-auto flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start gap-4 text-left">
              {/* Support Icon */}
              <div className="text-slate-700 shrink-0 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 38 38" fill="none" className="sm:w-[38px] sm:h-[38px]">
                  <path d="M1.9 14.2498C1.9 9.80855 6.27594 5.6998 12.35 5.6998C18.4241 5.6998 22.8 9.80855 22.8 14.2498C22.8 18.6911 18.4241 22.7998 12.35 22.7998C11.4416 22.7998 10.5331 22.687 9.60094 22.5029C9.39312 22.4614 9.17937 22.4911 8.99531 22.5861C8.63313 22.7701 8.28281 22.9423 7.92656 23.1026C6.24031 23.8686 4.35219 24.4742 2.49375 24.6464C3.37844 23.5182 4.085 22.2892 4.72625 21.0898C4.92219 20.7276 4.86281 20.2823 4.57781 19.9854C2.96875 18.2992 1.9 16.4526 1.9 14.2498ZM12.35 3.7998C5.52781 3.7998 0 8.48449 0 14.2498C0 16.8742 1.17562 19.0057 2.73125 20.7811C2.03656 22.0279 1.30625 23.1917 0.385937 24.1951L0.38 24.2011C-0.00593749 24.6167 -0.106875 25.2164 0.11875 25.7329C0.344375 26.2614 0.855 26.5998 1.425 26.5998C3.97812 26.5998 6.56094 25.8101 8.71031 24.8364C9.00125 24.7057 9.28031 24.5692 9.55937 24.4326C10.4678 24.5989 11.3941 24.7057 12.35 24.7057C19.1722 24.7057 24.7 20.0211 24.7 14.2557C24.7 8.49043 19.1722 3.7998 12.35 3.7998ZM26.5644 13.3295C32.1575 13.7154 36.1 17.6342 36.1 21.8498C36.1 24.0526 35.0312 25.8992 33.4222 27.5854C33.1372 27.8823 33.0778 28.3276 33.2738 28.6898C33.9209 29.8892 34.6216 31.1123 35.5062 32.2464C33.6478 32.0682 31.7537 31.4626 30.0734 30.7026C29.7172 30.5423 29.3669 30.3701 29.0047 30.1861C28.8147 30.0911 28.6009 30.0614 28.3991 30.1029C27.4728 30.287 26.5644 30.3998 25.65 30.3998C21.6006 30.3998 18.3112 28.577 16.5597 26.0476C15.9066 26.2257 15.2356 26.3564 14.5528 26.4514C16.5656 29.9129 20.7753 32.2998 25.65 32.2998C26.6059 32.2998 27.5322 32.1929 28.4406 32.0267C28.7137 32.1632 28.9987 32.2998 29.2897 32.4304C31.4391 33.4101 34.0219 34.1998 36.575 34.1998C37.145 34.1998 37.6556 33.8614 37.8812 33.3389C38.1069 32.8223 38 32.2167 37.62 31.807L37.6141 31.8011C36.6937 30.7917 35.9634 29.6339 35.2687 28.387C36.8244 26.6117 38 24.4801 38 21.8557C38 16.2507 32.7869 11.6729 26.2319 11.4176C26.3981 12.0351 26.5109 12.6764 26.5644 13.3354V13.3295Z" fill="#2A2A2D" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#2A2A2D] text-lg sm:text-[22px] font-bold mb-1">
                  24/7 Support
                </h4>
                <p className="text-[#4F5054] text-sm sm:text-base max-w-xl leading-relaxed">
                  Get help and advice from our friendly customer support team through email or live chat, or visit our Support Center.
                </p>
              </div>
            </div>

            <HoverButton 
              onClick={() => setIsModalOpen(true)}
              aria-label="Open quotation request modal"
              className="bg-[#0078D4] text-white px-7 py-3 rounded-xl font-medium text-sm whitespace-nowrap shadow-sm transition-colors duration-200 w-full sm:w-auto mt-2 sm:mt-0"
            >
              Contact Us
            </HoverButton>
          </div>

        </div>
      </section>
    </>
  );
}