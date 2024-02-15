import React from "react";

const SEOScript = () => {
  const gSuiteSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "google cloud console",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Unlock the power of cloud management with Google Cloud Console in Nepal with Nest nepal. Optimize your online presence with robust tools and seamless control over your Google Cloud Platform resources, designed for your business needs.",
        "sku": "gcp",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
                     
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "",
            "highprice": "",
"offercount": "5"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={gSuiteSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
