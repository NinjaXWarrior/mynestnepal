 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
 import {
  ALL_PLANS,
  BILLING_CONFIGS,
  COMPARISON_SLUGS,
  MICROSOFT_365_SECTIONS
} from "@/constants/comparisonValues";
 
 const ComparisonPlansTable = () => {
   return (
     <>
     <ComparisonTable1
             baseMonthlyPrices={{
               starter: 400,
               growth: 800,
               babal: 1400,
               ultimate: 2400,
             }}
             featuredIndex={2}
             planInfo={ALL_PLANS.MICROSOFT_365}
             slugs={COMPARISON_SLUGS["microsoft-365"]}
             sections={MICROSOFT_365_SECTIONS}
             billingOptions={BILLING_CONFIGS["google-workspace"]}
             headerBg="bg-white"
           />
     </>
   )
 }
 
 export default ComparisonPlansTable