import React from "react";

const SEOScript = () => {
  const ecommerceHostingSchema = () => {
    return {
      __html: `
 {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "eCommerce Hosting In Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Grow your business with the best E-commerce hosting in Nepal with scalable cloud servers, cPanel Accounts, and more.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Ecommerce Hosting",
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
      "name": "Annual eCommerce Hosting Plans",
      "url": "https://nestnepal.com/ecommerce-hosting-in-nepal/",
      "priceCurrency": "NPR",
      "lowPrice": "1250",
      "highPrice": "4000",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "eCommerce Basic - Annual",
          "description": "For New Online Stores Seeking Stability and Reliability. 50% Savings.",
          "price": "1250",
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
          "name": "eCommerce Starter - Annual",
          "description": "For Growing Businesses That Need Performance and Security. 50% Savings.",
          "price": "2500",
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
          "name": "eCommerce Extreme - Annual",
          "description": "For High-Traffic Stores Requiring Speed and Scalability. 50% Savings.",
          "price": "4000",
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
          "name": "VPS 4C/8G - Annual",
          "description": "For Enterprise-Level eCommerce with Maximum Power and Control. 50% Savings.",
          "price": "2000",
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
    }
  ]
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={ecommerceHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
