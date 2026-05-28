"use client";

import { createContext, useContext, useState } from "react";

const BillingCycleContext = createContext(null);

export const BillingCycleProvider = ({
  children,
  initialCycle = "annually",
}) => {
  const [billingCycle, setBillingCycle] = useState(initialCycle);

  return (
    <BillingCycleContext.Provider value={{ billingCycle, setBillingCycle }}>
      {children}
    </BillingCycleContext.Provider>
  );
};

export const useBillingCycle = () => {
  const billingCycleContext = useContext(BillingCycleContext);

  if (!billingCycleContext) {
    throw new Error("useBillingCycle must be used inside BillingCycleProvider");
  }

  return billingCycleContext;
};
