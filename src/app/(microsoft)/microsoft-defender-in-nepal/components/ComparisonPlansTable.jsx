 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
 import { ALL_PLANS, BILLING_CONFIGS, COMPARISON_SLUGS, MICROSOFT_DEFENDER_SECTIONS, MICROSOFT_LTSC_2024_SECTIONS } from "@/constants/comparisonValues";
 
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
          featuredIndex={0}
          planInfo={ALL_PLANS.MICROSOFT_DEFENDER}
          slugs={COMPARISON_SLUGS["microsoft-defender"]}
          sections={MICROSOFT_DEFENDER_SECTIONS}
          billingOptions={BILLING_CONFIGS["microsoft-defender"]}
          headerBg="bg-[#CDE1FC]"
        />  
     </>
   )
 }
 
 export default ComparisonPlansTable