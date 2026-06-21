"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

const Plans = () => {
  const [plan, setPlan] = useState({
    title: "Microsoft Copilot", // Updated default title context based on your image
    price: 54240, // Keeps your state logic, default updated to match image visuals if data fails
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;
      data.map((item) => {
        if (item.slug === "nordvpn-standard") {
          setPlan({
            ...plan,
            price: item.pricing.NPR.annually,
          });
        }
      });
    };
    getPrices();
  }, []);

  // Features updated to match the image context
  const features = [
    "Watch home shows and sports from abroad",
    "Shield against hackers on unsecured networks (like public Wi-Fi)",
    "Reduce online tracking by hiding your IP address",
    "Fast browsing, stronger security - your data stays always private."
  ]

  return (
    <div className="container my-10 " id="plans"
    >
      <div className="flex flex-col items-center rounded-xl sm:rounded-2xl pt-10 sm:pt-16 pb-0 sm:pb-16 px-0 sm:px-16"
        style={{
          backgroundImage: `
            url('/revamp/nord-vpn/plans-bg.webp')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Header Section */}
        <div className="text-center space-y-3 mb-10">
          <h2 className={`text-white!`}>
            Get NordVPN with Nest Nepal
          </h2>
          <p className={`text-white! text-sm md:text-base max-w-2xl mx-auto`}>
            Get NordVPN with strong security and reliable performance.
          </p>
        </div>

        <div className="w-full max-w-4xl bg-white rounded-xl  sm:rounded-2xl shadow-xl p-4 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-gradient-blue sm:border-0!">

          {/* Left Side: Product Info and Pricing */}
          <div className="lg:col-span-6 flex flex-col space-y-8 justify-between h-full lg:border-r lg:border-gray-100 lg:pr-4">
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center">
                <Image
                  src="/revamp/nord-vpn/mountain.svg"
                  alt="Icon"
                  width={60}
                  height={60}
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className={`text-[26px] font-bold text-[#18181F]`}>
                  {plan.title}
                </h3>
                <div className="flex items-center space-x-3 text-[#000000] text-[17px] mt-1">
                  <span className="flex items-center gap-1">
                    <Image
                      src="/revamp/nord-vpn/mobile.svg"
                      alt="Icon"
                      width={18}
                      height={18}
                      className="object-cover"
                    />
                    Mobile</span>
                  <span className="flex items-center gap-1">
                    <Image
                      src="/revamp/nord-vpn/desktop.svg"
                      alt="Icon"
                      width={18}
                      height={18}
                      className="object-cover"
                    /> Desktop</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="flex items-baseline text-[#18181F]">
                <span className="text-[28px] sm:text-[50px] font-bold tracking-tight mr-2">Rs.</span>
                <span className="text-[28px] sm:text-[50px] font-bold tracking-tight">
                  {plan.price.toLocaleString()}
                </span>
                <span className="text-[#18181F99] ml-2 text-base font-medium">/user/month</span>
              </div>
              <p className="text-[13px] text-[#494949CC]">Billed annually</p>
            </div>
          </div>

          {/* Right Side: Features and CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full lg:pl-4 space-y-8">
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm md:text-lg text-[#494949] leading-relaxed">
                  <div className="mt-1.5 bg-black text-white rounded-full p-0.5 flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="my-0">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
              <Link
                href="https://myaccount.nestwebhost.com/store/nordvpn/nordvpn-standard"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#E12D19] text-white font-normal px-8 py-3 rounded-xl transition-all duration-200 text-center shadow-lg shadow-red-500/20"
              >
                Buy Now
              </Link>
              <a
                href="tel:+977 9815111199"
                className="w-full sm:w-auto text-[#000000] text-base font-normal px-6 py-3 transition-colors duration-200 text-center"
              >
                Talk to Sales
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
    // </div>
  );
};

export default Plans;