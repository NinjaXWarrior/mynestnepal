import React from "react";

const SEOScript = () => {
  const cloudHostingSchema = () => {
    return {
      __html: `
 {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Cloud Hosting in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Unleash Your Business Potential with Nest Nepal's affordable Cloud Hosting Solutions.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Cloud Hosting",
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
      "name": "Annual Cloud Hosting Plans",
      "url": "https://nestnepal.com/cloud-hosting",
      "priceCurrency": "NPR",
      "lowPrice": "250",
      "highPrice": "1200",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Cloud Thikka - Annual",
          "description": "Empower Your Business with Cloud Thikka. 50% Savings.",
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
          "name": "Cloud Ramro - Annual",
          "description": "Transform Your Branding with Cloud Ramro. 50% Savings.",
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
          "name": "Cloud Babaal - Annual",
          "description": "Unleash Your Business Potential with Cloud Babaal. 50% Savings.",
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
          "name": "Cloud Mazzako - Annual",
          "description": "Elevate Your Website with Cloud Mazzako. 50% Savings.",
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
      "name": "Tri-Annual Cloud Hosting Plans",
      "url": "https://nestnepal.com/cloud-hosting",
      "priceCurrency": "NPR",
      "lowPrice": "150",
      "highPrice": "720",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Cloud Thikka - Tri-annual",
          "description": "Empower Your Business with Cloud Thikka. 70% Savings.",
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
          "name": "Cloud Ramro - Tri - annual",
          "description": "Transform Your Branding with Cloud Ramro. 70% Savings.",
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
          "name": "Cloud Babaal - Tri - annual",
          "description": "Unleash Your Business Potential with Cloud Babaal. 70% Savings.",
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
          "name": "Cloud Mazzako - Tri - annual",
          "description": "Elevate Your Website with Cloud Mazzako. 70% Savings.",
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
      dangerouslySetInnerHTML={cloudHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
