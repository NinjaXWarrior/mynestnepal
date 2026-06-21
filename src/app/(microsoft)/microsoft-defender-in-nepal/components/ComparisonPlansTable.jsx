 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
 import { ALL_PLANS, BILLING_CONFIGS, COMPARISON_SLUGS, MICROSOFT_DEFENDER_SECTIONS } from "@/constants/comparisonValues";
 
 const ComparisonPlansTable = () => {
   return (
     <>
      <ComparisonTable1
          featuredIndex={1}
          planInfo={ALL_PLANS.MICROSOFT_DEFENDER}
          slugs={COMPARISON_SLUGS["microsoft-defender"]}
          sections={MICROSOFT_DEFENDER_SECTIONS}
          billingOptions={BILLING_CONFIGS["microsoft-defender"]}
          headerBg="bg-[#C7EAFE]"
        />  
     </>
   )
 }
 
 export default ComparisonPlansTable