import React from "react";

const SEOScript = () => {
  const resellerHostingSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Reseller Hosting Plans",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/27d9637c-38d3-4ec7-2ee3-1cc3f4dfd200/public",
  "description": "Flexible and affordable reseller hosting plans from Nest Nepal with semi-annual and annual savings options.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "reseller-hosting",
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
    "url": "https://nestnepal.com/reseller-hosting/",
    "priceCurrency": "NPR",
    "lowPrice": "849",
    "highPrice": "6899",
    "offerCount": 10,
    "offers": [
      {
        "@type": "Offer",
        "name": "Rh-10 Annual Plan",
        "description": "Start your reseller journey with starter pack.",
        "price": "849",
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
        "name": "Rh-15 Annual Plan",
        "description": "Power up your reselling journey effortlessly.",
        "price": "1199",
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
        "name": "Rh-30 Annual Plan",
        "description": "Unlock the next level of reseller success.",
        "price": "1999",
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
        "name": "Rh-50 Annual Plan",
        "description": "Dominate reseller market with unparalleled performance.",
        "price": "2999",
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
        "name": "Rh-100 Annual Plan",
        "description": "Unlimited possibilities for unstoppable reseller growth.",
        "price": "4599",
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
        "name": "Rh-10 Semi-Annual Plan",
        "description": "Start your reseller journey with starter pack.",
        "price": "1273",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 6,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Rh-15 Semi-Annual Plan",
        "description": "Power up your reselling journey effortlessly.",
        "price": "1799",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 6,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Rh-30 Semi-Annual Plan",
        "description": "Unlock the next level of reseller success.",
        "price": "2999",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 6,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Rh-50 Semi-Annual Plan",
        "description": "Dominate reseller market with unparalleled performance.",
        "price": "4499",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 6,
          "unitCode": "MON"
        }
      },
      {
        "@type": "Offer",
        "name": "Rh-100 Semi-Annual Plan",
        "description": "Unlimited possibilities for unstoppable reseller growth.",
        "price": "6899",
        "priceCurrency": "NPR",
        "priceValidUntil": "2025-12-31",
        "availability": "https://schema.org/InStock",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 6,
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
      dangerouslySetInnerHTML={resellerHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
