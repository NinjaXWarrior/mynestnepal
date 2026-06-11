"use client";

import Image from "next/image";
import ContactButton from "../ui/Button";
import Timer from "./Timer";

export default function Pricing() {
  const storageItems = [
    { bold: "30GB pooled", normal: " Storage per user", icon: "/ads/drive.png" },
  ];

  const communicateItems = [
    { text: "Secured & Personalized Gmail", icon: "/ads/gmail.png" },
    { text: "Always-on Track with Schedule", icon: "/ads/google calendar.png" },
    { normal: "HD Video Calls", bold: "(100 Users)", icon: "/ads/google meet.png" },
    { text: "Gossip Secretly in your Group", icon: "/ads/google chat.png" },
  ];

  const collaborateItems = [
    { text: "Documents with Google Docs", icon: "/ads/google docs.png" },
    { text: "Data Insights with Google Sheets", icon: "/ads/google sheets.png" },
    { text: "Present with Google Slides", icon: "/ads/google slides.png" },
    { text: "Surveys, To-dos and Many More", icon: "/ads/google surveys.png" },
  ];

  const controlItems = [
    { text: "Basic Security & Admin Controls", icon: "/ads/google admin.png" },
    { text: "Standard Endpoint Management", icon: "/ads/google endpoint.png" },
    { text: "Smart SEARCH with Workspace", icon: "/ads/smart search.png" },
    { text: "Vault for eDiscovery", icon: "/ads/vault.png" },
    { text: "Backup options for Drive and Gmail", icon: "/ads/drive.png" },
  ];

  return (
    <section className="bg-white px-4 sm:px-5 py-10 sm:py-12 md:py-16 text-center">
      {/* Heading */}
      <p
        className="
          font-helvetica-display font-semibold sm:font-medium
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
          leading-tight tracking-[-0.015em]
          text-gray-900 max-w-4xl mx-auto
        "
      >
        <span className="text-google-blue"> सबै </span>Tools एउटै Platform मा{" "}
        <br className="hidden sm:block" />
        <span className="text-google-gradient block mt-2">Google Workspace</span>
      </p>

      <p className="my-4 text-base sm:text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-helvetica-display">
        Tailored Plans तपाईंको Online Presence को हरेक पहलुलाई{" "}
        <br className="hidden sm:block" />
        Elevate र Empower गर्न।
      </p>


      {/* Pricing Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 font-helvetica-display text-left">
        {/* Plan Card */}
        <div className="bg-white p-6 sm:p-8  text-center flex flex-col items-center md:border-r border-gray-200">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Starter
          </h3>

          <div className="sm:mb-6 pb-6  w-full">
            <div className="flex items-baseline justify-center gap-3">
              <span className="text-3xl sm:text-4xl font-medium text-gray-900">
                ₹ 499
              </span>
              <div className="relative inline-block">
                <span className="text-xl sm:text-2xl text-[#5F6368]">₹ 560</span>
                <span className="absolute left-0 top-1/2 w-full h-0.5 bg-red-500 rotate-[8deg] -translate-y-1/2" />
              </div>
            </div>

            <p className="mt-2 text-sm text-gray-600">per user / month</p>
            <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
              1 year commitment
              <span className="text-blue-500 font-bold">ⓘ</span>
            </p>
          </div>

          <ContactButton
            iconClassName="size-6!"
            size="big"
            variant="green"
            iconSrc="/ads/whatsapp.png"
            className="w-[90vw]! sm:w-[25vw]! lg:w-[15vw]!"
            onClick={() =>
              window.open("https://wa.me/9779815111199", "_blank")
            }
          />
        </div>

        {/* Features Column 1 */}
        <div className="bg-white p-4 sm:p-8 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Storage</h3>
          <ul className="space-y-3 mb-6">
            {storageItems.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm">
                <Image src={item.icon} alt="products" width={20} height={20} className="object-contain"/>
                <span className="text-gray-900">
                  <span className="font-bold">{item.bold}</span>
                  {item.normal}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="text-lg font-bold text-gray-900 mb-3">Communicate</h3>
          <ul className="space-y-3">
            {communicateItems.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm">
                <Image src={item.icon} alt="" width={20}
                 height={20} />
                <span className="text-gray-900">
                  {item.text && item.text}

                  {item.normal && (
                    <span className=" ml-1">
                      {item.normal}
                    </span>
                  )}

                  {item.bold && (
                    <span className="font-bold ml-1">
                      {item.bold}
                    </span>
                  )}
                </span>

              </li>
            ))}
          </ul>
        </div>

        {/* Features Column 2 */}
        <div className="bg-white p-2 sm:p-8 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Collaborate</h3>
          <ul className="space-y-3 mb-6">
            {collaborateItems.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm">
                <Image src={item.icon} alt="" width={20} height={20} />
                <span className="text-gray-900">{item.text}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-lg font-bold text-gray-900 mb-3">Control</h3>
          <ul className="space-y-3">
            {controlItems.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm">
                <Image src={item.icon} alt="" width={20} height={20} />
                <span className="text-gray-900">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
