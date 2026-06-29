"use client";

import { memo } from "react";
import { Award, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";


const INFO_ITEMS = [
  {
    icon: Award,
    title: "Milestones Achieved",
    body: "Established in 2018, we've earned the trust of over 2000+ clients, hosted 5000+ sites, and partnered with 100+ private corporations.",
  },
  {
    icon: ShieldCheck,
    title: "Commitment to Excellence",
    body: "We navigate challenges with unwavering determination, ensuring our continued presence and growth in the industry.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    body: "Round-the-clock customer support ensures your hosting needs are met with reliability and professionalism at any time.",
  },
];

function ModalInfoPane({ onMigrateClick }) {
  return (
    <div className="col-span-1 lg:col-span-6   p-5 sm:p-6 md:p-8 text-white flex flex-col justify-start space-y-6 bg-radial from-[#045DC3] to-[#1A326D]"

    >
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-white!">
          Get a Quotation!
        </h2>
        <p className="text-gray-100 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus unde omnis doloribus sunt repudiandae inventore est ea minima aliquid, at eius et.
        </p>
      </div>

      <div className="space-y-5 pt-6">
        {INFO_ITEMS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex items-start gap-3.5">
            <div className="p-2  rounded-lg shrink-0 mt-0.5">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.5 1.41L5.5 13.41L0 7.91L1.41 6.5L5.5 10.58L16.09 0L17.5 1.41Z" fill="white" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-bold tracking-wider">{title}</h4>
              <p className="text-[#F3F4F6] mt-1 leading-normal">{body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full p-4 xl:p-6 bg-white rounded-xl mt-auto">
        <p className="text-xl text-[#242424] font-medium">Move your site  with our  migration Service!</p>

        {onMigrateClick ? (
          <button
            onClick={onMigrateClick}
            style={{
              background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), #FFF"
            }}
            className="flex items-center justify-between w-fit gap-2 mt-4 px-4 py-3 rounded-lg text-white font-medium text-sm sm:text-base md:text-lg hover:scale-[1.01] transition-all duration-200"
          >
            <span>Migrate your site today</span>
            <span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.83594 14.1673L14.1693 5.83398M14.1693 14.1673V5.83398H5.83594" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg></span>
          </button>
        ) : (
          <Link href="/migrate-to-nest-nepal/">
            <button
              style={{
                background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), #FFF"
              }}
              className="flex items-center justify-between w-fit gap-2 mt-4 px-4 py-3 rounded-lg text-white font-medium text-sm sm:text-base md:text-lg hover:scale-[1.01] transition-all duration-200"
            >
              <span>Migrate your site today</span>
              <span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83594 14.1673L14.1693 5.83398M14.1693 14.1673V5.83398H5.83594" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg></span>
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default memo(ModalInfoPane);
