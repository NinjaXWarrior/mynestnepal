 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
 import { ALL_PLANS, BILLING_CONFIGS, COMPARISON_SLUGS, MICROSOFT_LTSC_2024_SECTIONS } from "@/constants/comparisonValues";
 
 const ComparisonPlansTable = () => {
   return (
     <>
      <ComparisonTable1
          // baseMonthlyPrices={{
          //   starter: 400,
          //   growth: 800,
          //   babal: 1400,
          //   ultimate: 2400,
          // }}
          featuredIndex={2}
          planInfo={ALL_PLANS.MICROSOFT_LTSC_2024}
          slugs={COMPARISON_SLUGS["microsoft-ltsc-2024"]}
          sections={MICROSOFT_LTSC_2024_SECTIONS}
          billingOptions={BILLING_CONFIGS["microsoft-ltsc-2024"]}
          headerBg="bg-white"
        />  
     </>
   )
 }
 
 export default ComparisonPlansTable