"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { useBillingCycle } from "@/context/BillingCycleContext";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import AdditionalPurchases from "./Additional";
import BillingCycleToggle from "./BillingCycleToggle";
import SectionToggle from "./SectionToggle";
import { planConfig } from "./data/plansData";
import { calculateSavings, getBuyLink, calculatePrice, getOriginalPrice } from "./utils/priceUtils";

function OptimizedHostingPlans() {
  const refFrom = "none";
  const activeOffer = "nestnew81";
  const { billingCycle, setBillingCycle } = useBillingCycle();
  const [activeSection, setActiveSection] = useState("email");
  const reference = useRef(null);
  const ref = useRef(null);

  const [updatedPrices, setUpdatedPrices] = useState({
    "zoho-crm-standard": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-professional": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-enterprise": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-ultimate": { monthly: 0, annually: 0, triennially: 0 },
  });

  useEffect(() => {
    const fetchPrices = () => {
      const data = whmcsData.products.product;
      const newPrices = { ...updatedPrices };

      data.forEach((item) => {
        if (planConfig[item.slug]) {
          newPrices[item.slug] = {
            monthly: item.pricing.NPR.monthly || 0,
            annually: item.pricing.NPR.annually || 0,
            triennially: item.pricing.NPR.triennially || 0,
          };
        }
      });

      setUpdatedPrices(newPrices);
    };

    fetchPrices();
  }, []);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const handleScroll = () => {
      // Remove unnecessary scroll handling for now
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveOffer = refFrom === activeOffer;
  
  const renderPlan = (slug) => {
    const config = planConfig[slug];
    const prices = updatedPrices[slug];
    
    if (!config || !prices) return null;
    
    const { title, moto, features, featured = false } = config;
    
    return (
      <EachPlans
        height=""
        border=" "
        activeBtn="bg-[#0067FF] "
        inActiveBtn="border-[#DADCE0] text-[#0067FF]"
        productTitle={title}
        productMoto={moto}
        featured={featured}
        offer={isActiveOffer ? "active" : "inactive"}
        price={calculatePrice(prices[billingCycle] || prices.annually, billingCycle, isActiveOffer)}
        billingCycle={billingCycle}
        buyLink={getBuyLink(slug, billingCycle, refFrom)}
        duration="user/mo"
        buttonName="Buy Now"
        savings={calculateSavings(billingCycle, isActiveOffer)}
      >
        {features?.map((item, index) => (
          <ul key={index} className="space-y-1 mt-4">
            {item.divider ? (
              <div className="min-h-px w-full bg-gray-200"></div>
            ) : (
              <li className="flex items-center justify-start gap-1">
                <Check size={18} color="#00A871" strokeWidth={2} />
                <div
                  className={cn(item.bg, "text-sm")}
                  dangerouslySetInnerHTML={{ __html: item.feature }}
                />
              </li>
            )}
          </ul>
        ))}
      </EachPlans>
    );
  };

  const handleMouseOver = () => {
    const html = document.querySelector("html");
    const body = document.querySelector("body");
    if (html) html.style.overscrollBehaviorX = "none";
    if (body) body.style.overscrollBehaviorX = "none";
  };

  const handleMouseOut = () => {
    const html = document.querySelector("html");
    const body = document.querySelector("body");
    if (html) html.style.overscrollBehaviorX = "auto";
    if (body) body.style.overscrollBehaviorX = "auto";
  };

  return (
    <section ref={reference} className="my-16 flex justify-between items-start">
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

        <div
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          className="relative"
        >
          {activeSection === "additional" ? (
            <AdditionalPurchases />
          ) : (
            <div
              className="w-full h-full bg-white p-2 rounded-2xl rounded-tl-none flex mx-auto overflow-x-scroll"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              {renderPlan("zoho-crm-standard")}
              {renderPlan("zoho-crm-professional")}
              {renderPlan("zoho-crm-enterprise")}
              {renderPlan("zoho-crm-ultimate")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default OptimizedHostingPlans;