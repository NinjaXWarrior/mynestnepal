 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
 import { ALL_PLANS, BILLING_CONFIGS, COMPARISON_SLUGS, MICROSOFT_POWERBI_SECTIONS } from "@/constants/comparisonValues";
 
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
          planInfo={ALL_PLANS.MICROSOFT_POWERBI}
          slugs={COMPARISON_SLUGS["microsoft-powerbi"]}
          sections={MICROSOFT_POWERBI_SECTIONS}
          billingOptions={BILLING_CONFIGS["microsoft-powerbi"]}
          headerBg="bg-[#FAF8F2]"
        />  
     </>
   )
 }
 
 export default ComparisonPlansTable