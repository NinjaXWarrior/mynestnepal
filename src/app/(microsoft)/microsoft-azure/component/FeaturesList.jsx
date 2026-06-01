import React from 'react'
import FeaturesElements from "@/components/reusables/FeaturesElements";
import azureData from "@/data/microsoft-azure.json";

const FeaturesList = () => {
    const { badge, items } = azureData.microsoft_azure_features_elements;

    return (
        <>
            <FeaturesElements badge={badge} items={items} />
        </>
    )
}

export default FeaturesList