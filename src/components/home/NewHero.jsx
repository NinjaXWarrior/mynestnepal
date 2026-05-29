"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
import CountUp from "react-countup";
import Button from "../reusables/Button";
import HeroData from "@/data/home.json";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });


function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");

  return (
    <>


      <Suspense fallback={null}>
        <Modal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </Suspense>


      <div className="bg-white  2xl:py-3  mb-12 lg:mb-0">
        <div className="container grid lg:grid-cols-10 gap-10 2xl:gap-10 lg:max-h-[450px] xl:max-h-[550px]! min-[1900px]:h-[560px]!">


          <div className="lg:col-span-5 h-fit flex flex-col pt-8  ">
            <div>
              <span className="bg-[#4385F3]/20   font-medium px-3 py-1 rounded-full flex w-fit mb-4">{HeroData.hero.badge}</span>
              <h1>
                {HeroData.hero.title}
              </h1>
              <p className="leading-tight lg:max-w-[525px] sm:leading-relaxed text-sm sm:text-lg pt-[10px] sm:pt-[18px] text-[#393939] text-left">
                {HeroData.hero.description}
              </p>
              <div className="py-5 2xl:my-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <div className="flex items-center gap-4 sm:gap-4">
                    <div className="relative flex flex-col items-center justify-center">
                      <p
                        className={
                          "text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 tracking-wide  "}>
                        Starting At
                      </p>
                    </div>

                    <div className="relative flex items-baseline gap-1 sm:gap-2">
                      <div
                        className="shine-bg absolute -top-2 sm:-top-3 right-8 sm:right-9 text-white font-bold text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full shadow-md z-[1]">
                        70% OFF
                      </div>
                      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Rs 90
                      </p>
                      <div className={"flex items-end "}>
                        <span className="text-sm sm:text-lg">
                          /mo{" "}
                          <span className="text-[10px] sm:text-xs">
                            {" "}
                            (tri-annually)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-row text-center gap-4 sm:gap-6 font-semibold text-base mt-3 items-center justify-start"}>
                <Button
                  href="#plans"
                  aria-label="View available web hosting plans"
                  className="bg-[#2267ee] text-white"
                  variant="default">
                  Check Plans
                </Button>
                <Button
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=" sm:w-auto"
                  onClick={() => setIsModalOpen(true)}>
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>


          <div className="lg:col-span-5   lg:ps-5 overflow-hidden   relative">
          
            <div className="flex   justify-center items-center 2xl:items-start h-fit  w-full">
              <div className="absolute inset-0 top-8 md:top-18 lg:top-0 lg:p-4 grid grid-cols-2 gap-y-10 md:gap-y-18 xl:gap-1  grid-rows-2">
              <StatCard/>
              </div>
              <Image
                width={1290}
                height={987}
                src="/revamp/home/hero.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain h-[85%] relative  z-20 "
                priority
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>


        </div>
      </div>
    </>
  );
}

export  function StatCard() {
  // Mock data for the avatar stack
  const avatars = [
    { id: 1, src: "/revamp/home/review1.png", alt: "User 1" },
    { id: 2, label: "R", bgColor: "bg-amber-900" }, // For the letter 'R' avatar
    { id: 3, src: "/revamp/home/review2.png", alt: "User 2" }, // Placeholder for the green badge/avatar
    { id: 4, src: "/revamp/home/review3.png", alt: "User 3" },
  ];

  return (
    <div className="p-2 sm:p-4 lg:p-1 xl:p-4 2xl:pt-8 bg-[#FAFAFA] rounded-2xl  border border-gray-100 flex flex-col gap-3 sm:gap-6 items-center text-center mr-9 sm:mr-16 lg:mr-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-8 w-full xl:mb-2 2xl:mb-6">
        {/* Clients Served */}
        <div className="flex flex-col text-center items-center">
          <span className="text-[4vw] lg:text-[2.2vw]  font-bold text-gray-800 tracking-tight">
            <CountUp
              end={HeroData.hero.stats["clients-served"].value}
              duration={2}
            />
            {HeroData.hero.stats["clients-served"].unit}+
          </span>
          <span className="text-[8px] sm:text-sm lg:text-xs xl:text-sm font-medium text-gray-600 xl:mt-2 leading-tight max-w-[100px]">
            Clients <br />
            Served
          </span>
        </div>

        {/* Service Delivered */}
        <div className="flex flex-col items-center">
          <span className="text-[4vw] lg:text-[2.2vw] font-bold text-gray-800 tracking-tight">
            <CountUp
              end={HeroData.hero.stats["websites-hosted"].value}
              duration={2}
            />
            {HeroData.hero.stats["websites-hosted"].unit}+
          </span>
          <span className="text-[8px] sm:text-sm lg:text-xs xl:text-sm font-medium text-gray-600 xl:mt-2 leading-tight max-w-[100px]">
            Service <br /> Delivered
          </span>
        </div>
      </div>

      {/* Reviews & Avatars Section */}
      <div className="relative pt-3 sm:pt-3 pb-1 sm:pb-2 xl:pb-2 px-2 sm:px-4 2xl:px-6 bg-white border border-gray-100 rounded-full  flex items-center justify-center ">
        {/* Google Rating Floating Badge */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white border border-gray-100 rounded-full px-2 sm:px-3 sm;py-0.5 flex items-center gap-1.5 shadow-sm whitespace-nowrap">
          {/* Google Logo Icon */}
          <svg className="size-2 sm:size-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          {/* 5 Stars */}
          <div className="flex text-amber-400 text-xs">
            {"★★★★⯨".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
          </div>
        </div>

        {/* Avatar Group Layout */}
        <div className="flex -space-x-3 items-center">
          {avatars.map((avatar) => (
            <div
              key={avatar.id}
              className="relative size-6  sm:size-10 lg:size-7 xl:size-10 rounded-full border-2 border-white overflow-hidden shadow-sm flex-shrink-0"
            >
              {avatar.src ? (
                <img
                  src={avatar.src}
                  alt={avatar.alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className={`w-full h-full flex items-center justify-center text-white text-sm font-bold ${avatar.bgColor}`}
                >
                  {avatar.label}
                </div>
              )}
            </div>
          ))}

          {/* Final Rating Bubble */}
          <div className="size-6 sm:size-7 xl:size-11 bg-[#1570EF] rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10 flex-shrink-0  sm:-ml-2">
            <span className="text-white text-[8px] sm:text-sm font-semibold">
              4.5
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;

// const NewHero = () => {
//   const HERO_LEFT_CONTENT_PROPS = {
//     // ── Badge Pill ────────────────────────────────────────────
//     badge: {
//       show: true,
//       text: "Web Hosting",
//       /** Tailwind classes for styling the pill's background, padding, and text color */
//       className: "bg-blue-100 text-blue-600",
//     },

//     // ── Main Heading (H1) ─────────────────────────────────────
//     h1: "Fast, Secure & Powerful Web Hosting in Nepal",
//     /** Tailwind text color utility */
//     h1Color: "text-gray-900",
//     /** Responsive text size utility */
//     h1Size: "text-4xl lg:text-[48px]",

//     // ── Description Paragraph ─────────────────────────────────
//     description:
//       "Fast, secure, and reliable web hosting in Nepal starting at just Rs. 1,800/year. Get unlimited bandwidth, unlimited NVMe-SSD storage, free SSL, and 24/7 support. Join 12,000+ happy customers today.",
//     /** Tailwind color utility for body text */
//     descColor: "text-gray-500",
//     /** Tailwind text size utilities */
//     descSize: "text-base sm:text-lg",

//     // ── Feature Checklist ─────────────────────────────────────
//     /** Array of strings rendered as an inline bulleted list with checkmarks */
//     features: [
//       "Seamless Onboarding",
//       "99.9% Uptime Guarantee",
//       "24/7 Expert Support",
//     ],

//     // ── Pricing Meta Block ────────────────────────────────────
//     pricing: {
//       show: false,
//       label: "Starting At",
//       labelColor: "text-gray-400",
//       price: "Rs 90",
//       priceColor: "text-gray-900",
//       cycle: "mo", // E.g., 'mo', 'yr'
//       duration: "(tri-annually)",
//       discount: {
//         show: true,
//         text: "70% OFF",
//         /** Tailwind classes for the small badge floating right above the price */
//         className: "bg-red-500 text-white",
//       },
//     },

//     // ── Primary Call-to-Action Button ─────────────────────────
//     primaryBtn: {
//       show: true,
//       text: "Check Plans",
//       href: "#plans",
//       ariaLabel: "View available web hosting plans",
//       /** Complete Tailwind class string applying layout, style, shapes, animations, and hover behaviors */
//       className:
//         "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 rounded-lg px-6 py-3 shadow-sm transition-all duration-200",
//     },

//     // ── Secondary Call-to-Action Button ───────────────────────
//     secondaryBtn: {
//       show: true,
//       text: "Get a quotation",
//       href: "#contact",
//       ariaLabel: "Get a service quotation",
//       /** Complete Tailwind class string applying outline styling and hover-state transitions */
//       className:
//         "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 rounded-lg px-6 py-3 transition-all duration-200",
//     },

//     // ── Metric / Stats Counter Row ────────────────────────────
//     stats: {
//       show: true,
//       valueColor: "text-gray-900",
//       labelColor: "text-gray-500",
//       /** Dynamic key-value metrics map displayed below buttons */
//       items: [
//         { value: "12K+", label: "Happy Clients" },
//         { value: "99.9%", label: "Uptime Tracked" },
//         { value: "10-Min", label: "Avg Response Time" },
//       ],
//     },
//   };
//   return (
//     <div>
//       <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
//     </div>
//   );
// }

// export default NewHero