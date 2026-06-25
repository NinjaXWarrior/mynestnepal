"use client";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    id: "copilot",
    label: "Copilot",
    title: "Microsoft Copilot",
    price: "54,240",
    priceNote: "Exclusive of taxes.",
    icon: "/images/optimized/copilot/copilotplan.png",
    buyLink: "https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-copilot",
    features: [
      "Always know what you have left to spend or save",
      "Get better insights with reports & real-time alerts",
      "Make informed decisions about your investment portfolio",
      "Plan for the future with projected cash flows",
    ],
  },
  {
    id: "studio",
    label: "MS Copilot Studio",
    title: "MS Copilot Studio",
    price: "1,20,000",
    priceNote: "Exclusive of taxes.",
    icon: "/images/optimized/copilot/copilotplan.png",
    buyLink: "https://myaccount.nestwebhost.com/store/microsoft-office-365/ms-copilot-studio",
    features: [
      "Build custom AI agents for your business workflows",
      "Automate repetitive tasks with intelligent bots",
      "Connect to 1000+ data sources and services",
      "Monitor and optimize agent performance easily",
    ],
  },
  {
    id: "365business",
    label: "MS Copilot 365 Business",
    title: "MS Copilot 365 Business",
    price: "2,40,000",
    priceNote: "Exclusive of taxes.",
    icon: "/images/optimized/copilot/copilotplan.png",
    buyLink: "https://myaccount.nestwebhost.com/store/microsoft-office-365/ms-copilot-365-business",
    features: [
      "Create documents and emails in seconds",
      "Summarize long meetings and chats instantly",
      "Analyze data and build charts with ease",
      "Design impressive presentations instantly",
    ],
  },
  {
    id: "enterprise",
    label: "Copilot Enterprise",
    title: "Copilot Enterprise",
    price: null,
    priceNote: "Contact us for pricing",
    icon: "/images/optimized/copilot/copilotplan.png",
    buyLink: "https://myaccount.nestwebhost.com/store/microsoft-office-365/copilot-enterprise",
    features: [
      "Enterprise-grade security and compliance",
      "Dedicated support with SLA guarantees",
      "Custom integrations with your existing tools",
      "Unlimited users with centralized admin controls",
    ],
  },
];

const MobileIcon = () => (
  <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 0C10.5304 0 11.0391 0.210714 11.4142 0.585787C11.7893 0.960859 12 1.46957 12 2V15.3333C12 15.8638 11.7893 16.3725 11.4142 16.7475C11.0391 17.1226 10.5304 17.3333 10 17.3333H2C1.46957 17.3333 0.960859 17.1226 0.585787 16.7475C0.210714 16.3725 0 15.8638 0 15.3333V2C0 1.46957 0.210714 0.960859 0.585787 0.585787C0.960859 0.210714 1.46957 0 2 0H10ZM2 1.33333C1.82319 1.33333 1.65362 1.40357 1.5286 1.5286C1.40357 1.65362 1.33333 1.82319 1.33333 2V15.3333C1.33333 15.5101 1.40357 15.6797 1.5286 15.8047C1.65362 15.9298 1.82319 16 2 16H10C10.1768 16 10.3464 15.9298 10.4714 15.8047C10.5964 15.6797 10.6667 15.5101 10.6667 15.3333V2C10.6667 1.82319 10.5964 1.65362 10.4714 1.5286C10.3464 1.40357 10.1768 1.33333 10 1.33333H2ZM8.09333 14.2093C8.19883 14.2308 8.29367 14.288 8.3618 14.3713C8.42992 14.4547 8.46714 14.559 8.46714 14.6667C8.46714 14.7743 8.42992 14.8787 8.3618 14.962C8.29367 15.0453 8.19883 15.1026 8.09333 15.124L8 15.1333H4C3.87623 15.1333 3.75753 15.0842 3.67002 14.9966C3.5825 14.9091 3.53333 14.7904 3.53333 14.6667C3.53333 14.5429 3.5825 14.4242 3.67002 14.3367C3.75753 14.2492 3.87623 14.2 4 14.2H8L8.09333 14.2093Z" fill="black" />
  </svg>
);

const DesktopIcon = () => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.875 17.5H10.5M10.5 17.5H13.125M10.5 17.5V14.875M10.5 14.875H16.625C17.0891 14.875 17.5342 14.6906 17.8624 14.3624C18.1906 14.0342 18.375 13.5891 18.375 13.125V5.25C18.375 4.78587 18.1906 4.34075 17.8624 4.01256C17.5342 3.68437 17.0891 3.5 16.625 3.5H4.375C3.91087 3.5 3.46575 3.68437 3.13756 4.01256C2.80937 4.34075 2.625 4.78587 2.625 5.25V13.125C2.625 13.5891 2.80937 14.0342 3.13756 14.3624C3.46575 14.6906 3.91087 14.875 4.375 14.875H10.5Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlanCard = ({ plan }) => (
  <div
    className="relative sm:rounded-xl shadow-md bg-white flex-shrink-0"
    style={{ width: "100%" }}
  >
    {/* Rainbow border */}
    <div
      className="absolute inset-0 rounded-xl pointer-events-none z-10"
      style={{
        padding: "2px",
        borderRadius: "12px",
        background: "linear-gradient(135deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "destination-out",
        maskComposite: "exclude",
      }}
    />

    {/* Mobile layout (< md) */}
    <div className="flex flex-col p-6 md:hidden">
      {/* Logo + title */}
      <div className="flex items-center gap-4 mb-4">
        <Image src={plan.icon} height={64} width={64} alt={plan.title} />
        <h3 className="font-medium text-[22px] leading-tight text-[#18181F]">
          {plan.title}
        </h3>
      </div>

      {/* Mobile / Desktop badges */}
      <div className="flex gap-6 mb-6">
        <div className="flex gap-2 items-center">
          <MobileIcon />
          <span className="text-sm text-[#18181F]">Mobile</span>
        </div>
        <div className="flex gap-2 items-center">
          <DesktopIcon />
          <span className="text-sm text-[#18181F]">Desktop</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-1">
        {plan.price ? (
          <div className="font-bold text-[#18181F]">
            <span className="text-[36px] leading-none">Rs. {plan.price}</span>
            <span className="text-base font-normal text-[#18181F]/60 ml-1">/year</span>
          </div>
        ) : (
          <span className="text-[36px] font-bold leading-none text-[#18181F]">Custom</span>
        )}
        <div className="text-sm text-[#494949]/70 mt-1">{plan.priceNote}</div>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-3 my-6">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="size-5 shrink-0 bg-[#18181F] rounded-full flex justify-center items-center mt-0.5">
              <Check strokeWidth={2.5} color="#fff" size={11} />
            </div>
            <span className="text-sm leading-6 text-[#18181F]">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Buttons — full width stacked */}
      <div className="flex flex-col gap-3 mt-auto">
        <Link
          href={plan.buyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#37482D] text-white font-medium text-sm py-3 px-6 rounded-md text-center w-full hover:opacity-90 transition-opacity"
        >
          {plan.id === "enterprise" ? "Contact Us" : "Get started"}
        </Link>
        <Link
          href={plan.buyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#000000] font-medium text-sm py-3 px-6 rounded-md text-center w-full"
        >
          Talk to Sales →
        </Link>
      </div>
    </div>

    {/* Desktop layout (>= md) */}
    <div className="hidden md:grid p-8 grid-cols-1 lg:grid-cols-2 lg:divide-x-[1.36px] divide-[#EAECF7]">
      {/* Left */}
      <div className="flex flex-col justify-between gap-4">
        <div className="flex gap-4 items-center">
          <Image src={plan.icon} height={80} width={80} alt={plan.title} />
          <div>
            <h3 className="font-medium text-2xl sm:text-[24px] sm:leading-[42px] text-[#18181F]">
              {plan.title}
            </h3>
            <div className="flex gap-8 text-black">
              <div className="flex gap-2 items-center">
                <MobileIcon />
                <span className="text-sm sm:text-base">Mobile</span>
              </div>
              <div className="flex gap-2 items-center">
                <DesktopIcon />
                <span className="text-sm sm:text-base">Desktop</span>
              </div>
            </div>
          </div>
        </div>

        <div className="font-semibold text-[#18181F]">
          {plan.price ? (
            <>
              <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">रु.</span>{" "}
              <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">{plan.price}</span>
              <span className="text-lg leading-8 text-[#18181F]/60">/year</span>
            </>
          ) : (
            <span className="text-4xl md:text-5xl lg:text-[48px] leading-none">Custom</span>
          )}
          <div className="text-sm sm:text-base leading-6 text-[#494949]/80 mt-1">
            {plan.priceNote}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex flex-col md:px-6">
        <ul className="flex flex-col gap-4 py-6">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-4">
              <div className="size-5 shrink-0 bg-[#37482D] rounded-full flex justify-center items-center mt-1">
                <Check strokeWidth={2.5} color="#fff" size={12} />
              </div>
              <span className="text-sm sm:text-base md:text-lg sm:leading-7 text-[#494949] max-w-[444px]">
                {feature}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col md:flex-row gap-4 mt-6 justify-between">
          <Link
            href={plan.buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#37482D] text-white lg:text-nowrap font-medium text-[14.5px] py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md text-center"
          >
            {plan.id === "enterprise" ? "Contact Us" : "Get started"}
          </Link>
          <Link
            href={plan.buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#000000] lg:text-nowrap font-medium text-[14.5px] sm:text-base py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md text-center"
          >
            Talk to Sales →
          </Link>
        </div>
      </div>
    </div>
  </div>
);

const Plan = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(plans.length - 1, i + 1));

  // Determine the two elements to display inside the mobile toolbar bar range
  const startMobileIndex = activeIndex === 0 ? 0 : activeIndex - 1;
  const mobileVisiblePlans = plans.slice(startMobileIndex, startMobileIndex + 2);

  return (
    <div className="container bg-[#37482D] rounded-xl mx-auto px-4 relative py-10" id="plans">
      {/* Heading */}
      <div className="pb-12">
        <h2 className="font-semibold text-[22px] sm:text-4xl lg:text-[42px] sm:leading-[44px] md:leading-[52px] text-white! text-center pb-2 px-2">
          Get Microsoft Copilot with Nest Nepal
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-[#e4e4e4] text-center px-2">
          Tailored Plans to Elevate and Empower Every Aspect of Your Online Presence
        </p>
      </div>

      {/* Tab Bar — mobile: arrows + two active labels, desktop: all tabs */}
      {/* Mobile tab bar */}
      <div className="flex justify-center mb-8 md:hidden">
        <div className="flex items-center bg-white rounded-full p-1 gap-1 max-w-full">
          <button
            onClick={prev}
            disabled={activeIndex === 0}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#18181F] disabled:opacity-30 transition-opacity shrink-0"
            aria-label="Previous plan"
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>

          <div className="flex gap-1 overflow-hidden">
            {mobileVisiblePlans.map((p) => {
              const actualIndex = plans.findIndex((plan) => plan.id === p.id);
              const isSelected = activeIndex === actualIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveIndex(actualIndex)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                    isSelected
                      ? "bg-[#37482D] text-white shadow-sm"
                      : "text-[#212121] hover:bg-[#37482D]/5"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={next}
            disabled={activeIndex === plans.length - 1}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#18181F] disabled:opacity-30 transition-opacity shrink-0"
            aria-label="Next plan"
          >
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Desktop tab bar */}
      <div className="hidden md:flex justify-center mb-8">
        <div className="flex items-center bg-white rounded-full p-1 gap-0 flex-wrap justify-center">
          {plans.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveIndex(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${activeIndex === i ? "bg-[#37482D] text-white" : "text-[#212121] hover:text-[#37482D]"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Carousel */}
      <div className="md:px-8 xl:px-30">
        <div className="overflow-hidden rounded-xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;