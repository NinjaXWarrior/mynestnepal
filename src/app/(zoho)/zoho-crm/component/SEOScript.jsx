import React from "react";

const SEOScript = () => {
  const zohoSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Zoho CRM In Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Customize and Grow Your Business with Nest Nepal's Zoho CRM Solutions.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Zoho CRM",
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
      "name": "Zoho CRM Monthly Plans",
      "url": "https://nestnepal.com/zoho-crm/",
      "priceCurrency": "NPR",
      "lowPrice": "2800",
      "highPrice": "9100",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "CRM Standard Monthly Plan",
          "description": "Streamline your business with Zoho CRM Standard.",
          "price": "2800",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Professional Monthly Plan",
          "description": "Maximize growth and profit with Zoho CRM Professional.",
          "price": "4900",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Enterprise Monthly Plan",
          "description": "Boost efficiency and growth with Zoho CRM Enterprise.",
          "price": "7000",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Ultimate Monthly Plan",
          "description": "Achieve peak potential with Zoho CRM Ultimate.",
          "price": "9100",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        }
      ]
    },
    {
      "@type": "AggregateOffer",
      "name": "Zoho CRM Annual Plans with Savings",
      "url": "https://nestnepal.com/zoho-crm/",
      "priceCurrency": "NPR",
      "lowPrice": "1960",
      "highPrice": "7280",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "CRM Standard Annual Plan",
          "description": "Streamline your business with Zoho CRM Standard. Save up to 34% with the annual plan.",
          "price": "1960",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "ANN"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Professional Annual Plan",
          "description": "Maximize growth and profit with Zoho CRM Professional. Save up to 34% with the annual plan.",
          "price": "3220",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "ANN"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Enterprise Annual Plan",
          "description": "Boost efficiency and growth with Zoho CRM Enterprise. Save up to 34% with the annual plan.",
          "price": "5600",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "ANN"
          },
          "url": "https://nestnepal.com/zoho-crm/"
        },
        {
          "@type": "Offer",
          "name": "CRM Ultimate Annual Plan",
          "description": "Achieve peak potential with Zoho CRM Ultimate. Save up to 34% with the annual plan.",
          "price": "7280",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "ANN"
          },
          "url": "https://nestnepal.com/zoho-crm/"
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
      dangerouslySetInnerHTML={zohoSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
