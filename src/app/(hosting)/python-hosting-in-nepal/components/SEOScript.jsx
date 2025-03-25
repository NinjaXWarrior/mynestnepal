import React from "react";

const SEOScript = () => {
  const pythonHostingSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Python Hosting In Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Propel your Python applications with Nest Nepal’s robust hosting solutions tailored for developers.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Python Hosting",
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
      "name": "Annual Python Hosting Plans",
      "url": "https://nestnepal.com/python-hosting-in-nepal/",
      "priceCurrency": "NPR",
      "lowPrice": "250",
      "highPrice": "1200",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Python Basic - Annual",
          "description": "Kickstart Your Business with the Power of Python. 50% Savings.",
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
          "name": "Python Standard - Annual",
          "description": "Elevate Your Business with Scalable Python Solutions. 50% Savings.",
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
          "name": "Python Advanced - Annual",
          "description": "Maximize Efficiency with High-Performance Python Development. 50% Savings.",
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
          "name": "Python Ultimate - Annual",
          "description": "Unleash Unlimited Potential with Cutting-Edge Python Capabilities. 50% Savings.",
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
      "name": "Tri-Annual Python Hosting Plans",
      "url": "https://nestnepal.com/python-hosting-in-nepal",
      "priceCurrency": "NPR",
      "lowPrice": "150",
      "highPrice": "720",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Python Basic - Tri-annual",
          "description": "Kickstart Your Business with the Power of Python. 70% Savings.",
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
          "name": "Python Standard - Tri - annual",
          "description": "Elevate Your Business with Scalable Python Solutions. 70% Savings.",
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
          "name": "Python Advanced - Tri - annual",
          "description": "Maximize Efficiency with High-Performance Python Development. 70% Savings.",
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
          "name": "Python Ultimate - Tri - annual",
          "description": "Unleash Unlimited Potential with Cutting-Edge Python Capabilities. 70% Savings.",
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
      dangerouslySetInnerHTML={pythonHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
