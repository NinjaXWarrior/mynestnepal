import React from "react";

const SEOScript = () => {
  const nodejsHostingSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Node.js Hosting In Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Power your Node.js applications today with Nest Nepal’s robust hosting solutions customized for developers.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Nodejs Hosting",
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
      "name": "Annual Node.js Hosting Plans",
      "url": "https://nestnepal.com/nodejs-hosting-in-nepal/",
      "priceCurrency": "NPR",
      "lowPrice": "250",
      "highPrice": "1200",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Node Basic - Annual",
          "description": "Kickstart Your Business with the Power of Node. 50% Savings.",
          "price": "250",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Standard - Annual",
          "description": "Elevate Your Business with Scalable Node Solutions. 50% Savings.",
          "price": "350",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Advanced - Annual",
          "description": "Maximize Efficiency with High-Performance Node Development. 50% Savings.",
          "price": "650",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Ultimate - Annual",
          "description": "Unleash Unlimited Potential with Cutting-Edge Node Capabilities. 50% Savings.",
          "price": "1200",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "ANN"
          }
        }
      ]
    },
    {
      "@type": "AggregateOffer",
      "name": "Tri-Annual Node.js Hosting Plans",
      "url": "https://nestnepal.com/nodejs-hosting-in-nepal/",
      "priceCurrency": "NPR",
      "lowPrice": "150",
      "highPrice": "720",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Node Basic - Tri-annual",
          "description": "Kickstart Your Business with the Power of Node. 70% Savings.",
          "price": "150",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 3,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Standard - Tri - annual",
          "description": "Elevate Your Business with Scalable Node Solutions. 70% Savings.",
          "price": "210",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 3,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Advanced - Tri - annual",
          "description": "Maximize Efficiency with High-Performance Node Development. 70% Savings.",
          "price": "390",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 3,
            "unitCode": "ANN"
          }
        },
        {
          "@type": "Offer",
          "name": "Node Ultimate - Tri - annual",
          "description": "Unleash Unlimited Potential with Cutting-Edge Node Capabilities. 70% Savings.",
          "price": "720",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 3,
            "unitCode": "ANN"
          }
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
      dangerouslySetInnerHTML={nodejsHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
