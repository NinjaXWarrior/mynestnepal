import React from "react";

const SEOScript = () => {
  const zohoSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Zoho Workplace in Nepal",
  "image": "https://nestnepal.com/wp-content/uploads/2023/07/Zoho-Workplace-Nepal.png",
  "description": "Enhance your business communication and collaboration with Zoho Workplace from Nest Nepal.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Zoho Workplace",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "7860"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "4.6",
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
      "name": "Zoho Workplace Monthly Plans",
      "url": "https://nestnepal.com/zoho/",
      "priceCurrency": "NPR",
      "lowPrice": "149",
      "highPrice": "899",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Mail Lite 5GB Monthly Plan",
          "description": "Essential email hosting with 5GB storage.",
          "price": "149",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Mail Lite 10GB Monthly Plan",
          "description": "Enhanced email hosting with 10GB storage.",
          "price": "199",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Workplace Standard Monthly Plan",
          "description": "Comprehensive suite with email, storage, and office apps.",
          "price": "449",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Workplace Professional Monthly Plan",
          "description": "Advanced features with more storage and tools.",
          "price": "899",
          "priceCurrency": "NPR",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "MON"
          },
          "url": "https://nestnepal.com/zoho/"
        }
      ]
    },
    {
      "@type": "AggregateOffer",
      "name": "Zoho Workplace Annual Plans",
      "url": "https://nestnepal.com/zoho/",
      "priceCurrency": "NPR",
      "lowPrice": "1788",
      "highPrice": "10788",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Mail Lite 5GB Annual Plan",
          "description": "Essential email hosting with 5GB storage (annual billing).",
          "price": "1788",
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
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Mail Lite 10GB Annual Plan",
          "description": "Enhanced email hosting with 10GB storage (annual billing).",
          "price": "2388",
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
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Workplace Standard Annual Plan",
          "description": "Comprehensive suite with email, storage, and office apps (annual billing).",
          "price": "5388",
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
          "url": "https://nestnepal.com/zoho/"
        },
        {
          "@type": "Offer",
          "name": "Workplace Professional Annual Plan",
          "description": "Advanced features with more storage and tools (annual billing).",
          "price": "10788",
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
          "url": "https://nestnepal.com/zoho/"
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
