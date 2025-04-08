import React from "react";

const SEOScript = () => {
  const resellerHostingSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Reseller Hosting Plans",
  "description": "Flexible and affordable reseller hosting plans from Nest Nepal with semi-annual and annual savings options.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
   "sku": "Reseller Hosting",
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
      "name": "Semi-Annual Reseller Hosting Plans",
      "url": "https://nestnepal.com/reseller-hosting/",
      "priceCurrency": "NPR",
      "lowPrice": "1273",
      "highPrice": "6899",
      "offerCount": "5",
      "offers": [
        {
          "@type": "Offer",
          "name": "Rh-10 Semi-Annual Plan",
          "description": "Start your reseller journey with starter pack.",
          "price": "1273",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitCode": "MON"
          },
          "discount": "25% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-15 Semi-Annual Plan",
          "description": "Power up your reselling journey effortlessly.",
          "price": "1799",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitCode": "MON"
          },
          "discount": "25% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-30 Semi-Annual Plan",
          "description": "Unlock the next level of reseller success.",
          "price": "2999",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitCode": "MON"
          },
          "discount": "25% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-50 Semi-Annual Plan",
          "description": "Dominate reseller market with unparalleled performance.",
          "price": "4499",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitCode": "MON"
          },
          "discount": "25% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-100 Semi-Annual Plan",
          "description": "Unlimited possibilities for unstoppable reseller growth.",
          "price": "6899",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitCode": "MON"
          },
          "discount": "25% Savings"
        }
      ]
    },
    {
      "@type": "AggregateOffer",
      "name": "Annual Reseller Hosting Plans",
      "url": "https://nestnepal.com/reseller-hosting/",
      "priceCurrency": "NPR",
      "lowPrice": "849",
      "highPrice": "4599",
      "offerCount": "5",
      "offers": [
        {
          "@type": "Offer",
          "name": "Rh-10 Annual Plan",
          "description": "Start your reseller journey with starter pack.",
          "price": "849",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "MON"
          },
          "discount": "50% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-15 Annual Plan",
          "description": "Power up your reselling journey effortlessly.",
          "price": "1199",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "MON"
          },
          "discount": "50% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-30 Annual Plan",
          "description": "Unlock the next level of reseller success.",
          "price": "1999",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "MON"
          },
          "discount": "50% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-50 Annual Plan",
          "description": "Dominate reseller market with unparalleled performance.",
          "price": "2999",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "MON"
          },
          "discount": "50% Savings"
        },
        {
          "@type": "Offer",
          "name": "Rh-100 Annual Plan",
          "description": "Unlimited possibilities for unstoppable reseller growth.",
          "price": "4599",
          "priceCurrency": "NPR",
          "eligibleDuration": {
            "@type": "QuantitativeValue",
            "value": 12,
            "unitCode": "MON"
          },
          "discount": "50% Savings"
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
      dangerouslySetInnerHTML={resellerHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
