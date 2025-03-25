import React from "react";

const SEOScript = () => {
  const webHostingSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Web Hosting in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
"description": "Affordable web hosting with enhanced features for individuals, growing businesses and entrepreneurs.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Web Hosting",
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
      "name": "Annual Web Hosting Plans",
      "url": "https://nestnepal.com/web-hosting",
      "priceCurrency": "NPR",
      "lowPrice": "150",
      "highPrice": "600",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Web Essential - Annual",
          "description": "Affordable web hosting for individuals and small businesses. 50% Savings.",
          "price": "150",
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
          "name": "Web Plus - Annual",
          "description": "Enhanced rich-features for growing businesses and organizations. 50% Savings.",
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
          "name": "Web Pro - Annual",
          "description": "Advanced tools for ambitious entrepreneurs for their success. 50% Savings.",
          "price": "450",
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
          "name": "Web Ultimate - Annual",
          "description": "Unparalleled performance and unlimited resources for power users. 50% Savings.",
          "price": "600",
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
      "name": "Tri-Annual Web Hosting Plans",
      "url": "https://nestnepal.com/web-hosting",
      "priceCurrency": "NPR",
      "lowPrice": "90",
      "highPrice": "360",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Web Essential - Tri-Annual",
          "description": "Affordable web hosting for individuals and small businesses. 70% Savings.",
          "price": "90",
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
          "name": "Web Plus - Tri-Annual",
          "description": "Enhanced rich-features for growing businesses and organizations. 70% Savings.",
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
          "name": "Web Pro - Tri-Annual",
          "description": "Advanced tools for ambitious entrepreneurs for their success. 70% Savings.",
          "price": "270",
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
          "name": "Web Ultimate - Tri-Annual",
          "description": "Unparalleled performance and unlimited resources for power users. 70% Savings.",
          "price": "360",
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
      dangerouslySetInnerHTML={webHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
