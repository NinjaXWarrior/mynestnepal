// components/reusables/universal/PlanGrid.tsx
import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import EachPlans from "../reusables/universal/EachPlans";


export const PlanGrid= ({
  plans,
  className,
  cardClassName,
}) => {
  return (
<div
  className={cn(
    "grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white xl:p-2 rounded-2xl rounded-tl-none",
    plans.length >= 4
      ? "xl:grid-cols-4"
      : plans.length === 3
      ? "xl:grid-cols-3"
      : "xl:grid-cols-2",
    className
  )}
>
      {plans.map((plan) => (
        <EachPlans
          key={plan.slug}
          height=""
          border=" "
          activeBtn="bg-[#0067FF]"
          inActiveBtn="border-[#DADCE0] text-[#0067FF]"
          productTitle={plan.title}
          productMoto={plan.motto}
          featured={plan.featured}
          offer={plan.offer || "inactive"}
          price={plan.price}
          billingCycle={plan.billingCycle}
          buyLink={plan.buyLink}
          duration="user/mo"
          buttonName="Buy Now"
          savings={plan.savings}
          className={cardClassName}
        >
          {plan.features && Array.isArray(plan.features) ? (
            plan.features.map((item, index) => (
              <ul key={index} className="space-y-1 mt-4">
                {item.divider ? (
                  <div className="min-h-px w-full bg-gray-200" />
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
            ))
          ) : plan.children ? (
            plan.children
          ) : null}
        </EachPlans>
      ))}
    </div>
  );
};