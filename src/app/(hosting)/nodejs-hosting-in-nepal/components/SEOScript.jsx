import React from "react";

const SEOScript = () => {
  const nodejsHostingSchema = () => {
    return {
      __html: `
    {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Node.js Hosting in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Power your Node.js applications today with Nest Nepal’s robust hosting solutions, optimized for performance and developer flexibility.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "nodejs-hosting",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "review": {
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
  },
  "offers": {
    "@type": "AggregateOffer",
    "url": "https://nestnepal.com/nodejs-hosting-in-nepal/",
    "priceCurrency": "NPR",
    "lowPrice": "150",
    "highPrice": "1200",
    "offerCount": 8,
    "offers": [
      {
        "@type": "Offer",
        "name": "Node Basic - Annual",
        "description": "Kickstart your business with the power of Node.js. 50% Savings.",
        "price": "250",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Standard - Annual",
        "description": "Elevate your business with scalable Node.js solutions. 50% Savings.",
        "price": "350",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Advanced - Annual",
        "description": "Maximize efficiency with high-performance Node.js hosting. 50% Savings.",
        "price": "650",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Ultimate - Annual",
        "description": "Unleash potential with cutting-edge Node.js capabilities. 50% Savings.",
        "price": "1200",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Basic - Tri-Annual",
        "description": "Kickstart your business with the power of Node.js. 70% Savings.",
        "price": "150",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 36,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Standard - Tri-Annual",
        "description": "Elevate your business with scalable Node.js solutions. 70% Savings.",
        "price": "210",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 36,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Advanced - Tri-Annual",
        "description": "Maximize efficiency with high-performance Node.js hosting. 70% Savings.",
        "price": "390",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 36,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Node Ultimate - Tri-Annual",
        "description": "Unleash potential with cutting-edge Node.js capabilities. 70% Savings.",
        "price": "720",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 36,
          "unitCode": "MON"
        }
      }
    ]
  }
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={nodejsHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
