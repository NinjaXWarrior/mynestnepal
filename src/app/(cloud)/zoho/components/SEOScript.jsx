import React from "react";

const SEOScript = () => {
  const zohoSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Zoho Workplace",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Buy Zoho Workplace in Nepal at Rs. 599 per month from Nest Nepal. Get your Zoho Workplace from Authorized Reseller in Nepal at an affordable price with 24/7 support.",
        "sku": "zoho workplace",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
                     
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "599",
            "highprice": "1199",
"offercount": "5"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={zohoSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
