"use client";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";

export default function Consultation() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");
  return (
    <>
      {" "}
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="w-full bg-white mt-[1rem] md:mt-[4rem] mb-[5rem]">
        {/* TOP: Heading + subtitle */}
        <div className="text-center py-[3rem] md:py-14 px-6">
          <h2 className="heading2 mb-4">Schedule a consultation today!</h2>
          <p className="paragraph max-w-3xl mx-auto">
            Discover how Zoho Mail can improve your business communication with
            secure, ad-free, and professional email hosting. Our experts will
            help you set up and customize Zoho Mail to match your organization’s
            needs.
          </p>
        </div>

        <div
          className="w-full relative overflow-hidden"
          style={{ background: "#fef9ec", minHeight: "340px" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-end md:items-center px-5 sm:px-8 lg:px-10  gap-6">
            {/* Girl image - sits on the cream bg, slightly overflowing top */}

            <Image
              src="/images/zoho-mail/nest_girl.png"
              alt="Girl"
              width={220}
              height={220}
              className="w-[330px] h-auto object-contain drop-shadow-sm relative -bottom-10 hidden md:block"
            />

            {/* Right content */}
            <div className="flex-1 py-12">
              <h3 className="text-3xl md:text-4xl lg:text-[60px] xl:text-[70px] font-normal text-gray-900 md:leading-[36px] lg:leading-[60px] xl:leading-[70px] mb-6 tracking-[-1px] xl:tracking-[-4px]">
                Book a personalized
                <br />
                consultation to explore:
              </h3>

              {/* Feature list */}
              <ul className="space-y-3 mb-8">
                {[
                  "Advanced security & compliance to protect your business data",
                  "Custom domain email setup for a professional brand presence",
                  "Seamless integration with Zoho apps and existing tools ",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-gray-700 text-sm"
                  >
                    <span
                      className="flex-shrink-0 size-4 rounded-full flex items-center justify-center"
                      style={{ background: "#252525" }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-lg text-white font-semibold text-sm hover:opacity-90 transition-all"
                style={{ background: "#3269BB" }}
              >
                Book a Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
