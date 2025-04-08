import React from "react";

const SEOScript = () => {
  const office365Schema = () => {
    return {
      __html: `
    {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Office LTSC In Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Get Microsoft Office LTSC today with a one-time purchase. Enjoy stability, security, and lifetime access with Nest Nepal.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Microsoft Office LTSC",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "4.7",
        "bestRating": "5"
      },
      "author": {
        "@type": "Organization",
        "name": "Nest Nepal"
      }
    }
  ],
  "offers": [
    {
      "@type": "AggregateOffer",
      "name": "Microsoft Office LTSC 2024",
      "url": "https://nestnepal.com/microsoft-office-ltsc/",
      "priceCurrency": "NPR",
      "lowPrice": "69300",
      "highPrice": "94500",
      "offerCount": "3",
      "offers": [
        {
          "@type": "Offer",
          "name": "Office LTSC Standard for Mac 2024",
          "description": "Boost productivity with Office LTSC Standard for Mac 2024.",
          "price": "69300",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "EACH"
          },
          "device": "Mac",
          "url": "https://nestnepal.com/microsoft-office-ltsc/"
        },
        {
          "@type": "Offer",
          "name": "Office LTSC Standard 2024",
          "description": "Boost productivity with Office LTSC Standard for Windows 2024.",
          "price": "69300",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "EACH"
          },
          "device": "Windows",
          "url": "https://nestnepal.com/microsoft-office-ltsc/"
        },
        {
          "@type": "Offer",
          "name": "Office LTSC Professional Plus 2024",
          "description": "Enhance efficiency with Office LTSC Professional Plus 2024.",
          "price": "94500",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "EACH"
          },
          "device": ["Windows", "Mac"],
          "url": "https://nestnepal.com/microsoft-office-ltsc/"
        }
      ]
    }    
  ]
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
