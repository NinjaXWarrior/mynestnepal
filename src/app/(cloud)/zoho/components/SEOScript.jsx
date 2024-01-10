import React from "react";

const SEOScript = () => {
  const zohoSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Zoho Workspace",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Buy Zoho Workplace or Mail in Nepal at Rs. 199 per month from Nest Nepal. Get your Zoho Mail or Workspace from Best Reseller in Nepal at an affordable with 24/7 support",
        "sku": "Zoho Mail",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
        "review": {
            "@type": "Review",
            "reviewRating": { "@type": "Rating", "ratingValue": "4.7", "bestRating": "5" },
            "author": { "@type": "Organization", "name": "Nest Nepal" }
        },
             
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "199",
            "highprice": "1199",
"offercount": "4"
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
