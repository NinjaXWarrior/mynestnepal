"use client";

import React from "react";

function BillingCycleToggle({ 
  billingCycle, 
  setBillingCycle, 
  refFrom, 
  activeOffer,
  hide = false 
}) {
  if (hide) return null;
  
  const isActiveOffer = refFrom === activeOffer;
  const discount = billingCycle === "annually" ? "50%" : "70%";
  
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-nowrap text-gray-600">
        {billingCycle === "annually" ? `Annual (Save ${discount})` : `Triannual (Save ${discount})`}
      </span>

      <div className="flex items-center justify-center w-full relative">
        <div className="flex bg-white border border-gray-300 rounded-[46px] px-1 py-1 relative items-center justify-center">
          <button
            className={`whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-medium md:font-bold ${
              billingCycle === "annually"
                ? "bg-[#0067FF] text-white"
                : "hover:bg-gray-100/75"
            }`}
            onClick={() => setBillingCycle("annually")}
          >
            Annually
          </button>
          <button
            className={`whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-medium md:font-bold ${
              billingCycle === "triennially"
                ? "bg-[#0067FF] text-white"
                : "hover:bg-gray-100/75"
            }`}
            onClick={() => setBillingCycle("triennially")}
          >
            Tri-Annually
          </button>
          
          {/* Mobile discount badge */}
          <div className="md:hidden">
            <div className="w-25 bg-blue-500 absolute -top-6.75 right-8 h-6.5 rounded-t-md" />
            <div className="absolute text-white -top-5.75 right-14.5 font-medium z-1">
              {isActiveOffer ? "80% off" : "70% off"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingCycleToggle;