"use client";

import BenefitsReusable from "@/components/reusables/BenefitsReusable";
import { useBillingCycle } from "@/context/BillingCycleContext";
import { poppinsfont } from "@/components/font/poppins";
import React, { useState } from "react";
import BillingCycleToggle from "./BillingCycleToggle";
import SectionToggle from "./SectionToggle";
import AdditionalPurchases from "./Additional";
import { dmsansfont } from "@/components/font/dmsans";

const hostingData = {
  topTitle: "Zoho CRM",
  topDescription: "Get all these features with our Zoho CRM plans.",
  features: [
    {
      title: "Customizable Dashboards",
      description:
        "Track key metrics with personalized and easy-to-read dashboards.",
      image: "/images/zohocrm/settings.svg",
    },
    {
      title: "Automation Tools",
      description:
        "Streamline tasks and increase efficiency with automated workflows.",
      image: "/images/zohocrm/backups.svg",
    },
    {
      title: "Omni-Channel Communication",
      description: "Engage customers across email, social media, and more.",
      image: "/images/zohocrm/tools.svg",
    },
    {
      title: "Advanced Analytics",
      description:
        "Gain insights with detailed reports and performance metrics.",
      image: "/images/zohocrm/traffic.svg",
    },
    {
      title: "Lead Management",
      description:
        "Track, nurture, and convert leads into long-term customers.",
      image: "/images/zohocrm/bandwidth.svg",
    },
    {
      title: "Collaboration Tools",
      description:
        "Collaborate seamlessly with your team on customer accounts.",
      image: "/images/zohocrm/migrations.svg",
    },
  ],
};

const Plan = () => {
  const refFrom = "none";
  const activeOffer = "nestnew81";
  const { billingCycle, setBillingCycle } = useBillingCycle();
  const [activeSection, setActiveSection] = useState("email");

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="my-16 flex justify-between items-start">
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-2 sm:gap-4 items-center">
            <h2
              className={`text-center font-bold md:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 ${poppinsfont}`}
              id="plans"
            >
              Choose the Best{" "}
              <span className="bg-[#2267ee] text-transparent bg-clip-text">
                Zoho CRM
              </span>{" "}
              for Your Business
            </h2>
            <h3
              className={`text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-190 md:mt-2 ${poppinsfont}`}
            >
              Find the perfect plan to simplify your sales operations and accelerate deal closures.
            </h3>
          </div>

          {/* Tabs and Billing Cycle Toggle */}
          <div className="flex justify-between mt-10 items-center gap-10 flex-wrap">
            <SectionToggle 
              activeSection={activeSection} 
              setActiveSection={setActiveSection} 
            />
            
            <BillingCycleToggle
              billingCycle={billingCycle}
              setBillingCycle={setBillingCycle}
              refFrom={refFrom}
              activeOffer={activeOffer}
              hide={activeSection === "additional"}
            />
          </div>

          {/* Main Content Section */}
          <div className="relative mt-4">
            {activeSection === "additional" ? (
              <AdditionalPurchases />
            ) : (
              <div className="w-full h-full bg-white p-2 rounded-2xl rounded-tl-none">
                {/* Placeholder for plans - You can add the actual plan cards here */}
                <div className="p-8 text-center">
                  <h3 className={`text-2xl font-bold ${poppinsfont}`}>
                    Email & Collaboration Suite Plans
                  </h3>
                  <p className={`mt-4 text-gray-600 ${dmsansfont}`}>
                    Your Zoho CRM plan selection would appear here
                  </p>
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Placeholder plan cards */}
                    {["Standard", "Professional", "Enterprise", "Ultimate"].map((plan) => (
                      <div key={plan} className="border border-gray-200 rounded-lg p-4">
                        <h4 className="font-bold text-lg">{plan} Plan</h4>
                        <p className="text-gray-600 text-sm mt-2">
                          Feature description for {plan} plan
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <BenefitsReusable
        title={hostingData.topTitle}
        subtitle={hostingData.topDescription}
        features={hostingData.features}
      />
    </div>
  );
};

export default Plan;