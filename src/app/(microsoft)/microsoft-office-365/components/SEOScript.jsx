import React from "react";

const SEOScript = () => {
  const office365Schema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Microsoft Office 365",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
        "sku": "Microsoft Office 365",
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
            "lowprice": "420",
            "highprice": "3099",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={office365Schema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
