// components/reusables/universal/BillingToggle.tsx
import { useBillingCycle } from "@/context/BillingCycleContext";
import { cn } from "@/lib/utils";

export const BillingToggle = () => {
  const { billingCycle, setBillingCycle } = useBillingCycle();
  const refFrom = "none";
  const activeOffer = "nestnew81";

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600">
        {billingCycle === "annually"
          ? "Annual (Save 50%)"
          : "Triannual (Save 70%)"}
      </span>
      <div className="flex bg-white border border-gray-300 rounded-[46px] p-1">
        <button
          className={cn(
            "px-4 py-2 rounded-[36px] transition-all text-sm font-medium",
            billingCycle === "annually"
              ? "bg-[#0067FF] text-white"
              : "hover:bg-gray-100"
          )}
          onClick={() => setBillingCycle("annually")}
        >
          Annually
        </button>
        <button
          className={cn(
            "px-4 py-2 rounded-[36px] transition-all text-sm font-medium",
            billingCycle === "triennially"
              ? "bg-[#0067FF] text-white"
              : "hover:bg-gray-100"
          )}
          onClick={() => setBillingCycle("triennially")}
        >
          Tri-Annually
         
        </button>
      </div>
    </div>
  );
};