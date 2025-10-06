import React from "react";

const SEOScript = () => {
  const office365Schema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "NordVPN Standard Plan – 1 Year Subscription in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Secure your internet with NordVPN's Standard Plan. Enjoy one year of protection against malware, password theft, and online threats. Buy NordVPN in Nepal through Nest Nepal.",
  "sku": "nordvpn-standard-1yr",
  "brand": {
    "@type": "Brand",
    "name": "NordVPN"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "6532"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "4.8",
        "bestRating": "5"
      },
      "author": {
        "@type": "Organization",
        "name": "Nest Nepal"
      }
    }
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://nestnepal.com/nord-vpn-in-nepal",
    "priceCurrency": "NPR",
    "price": "12600",
    "priceValidUntil": "2026-12-31",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": 12600,
      "priceCurrency": "NPR",
      "billingDuration": 12,
      "billingIncrement": 12,
      "unitText": "YEAR"
    },
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": {
      "@type": "Organization",
      "name": "Nest Nepal"
    }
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
