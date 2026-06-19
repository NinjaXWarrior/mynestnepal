import React from 'react'
import FeaturesElements from "@/components/reusables/FeaturesElements";
import GlobalData from "@/data/microsoft-powerbi.json";

const FeaturesList = () => {
  const { badge, items } = GlobalData.powerbi_features_elements;

  return (
    <>
      <FeaturesElements badge={badge} items={items} bgImage="/revamp/microsoft-powerbi/features-bg.webp" />
    </>
  )
}

export default FeaturesList