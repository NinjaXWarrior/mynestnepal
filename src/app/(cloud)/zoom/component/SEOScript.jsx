const SEOScript = () => {
  const zoomSchema = () => {
    return {
      __html: `
  {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Zoom in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Zoom video conferencing solutions in Nepal from Nest Nepal. Enhance team collaboration, communication, and productivity with Zoom Pro, Business, and Large Meeting plans.",
  "sku": "zoom",
  "category": "SoftwareApplication",
  "brand": {
    "@type": "Brand",
    "name": "Zoom"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": 4.7,
    "bestRating": 5,
    "worstRating": 1,
    "reviewCount": 7860
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": 4.7,
        "bestRating": 5
      },
      "author": {
        "@type": "Person",
        "name": "Verified Customer"
      }
    }
  ],
  "offers": [
    {
      "@type": "Offer",
      "name": "Zoom Pro",
      "description": "Enhance collaboration and productivity with Zoom Pro. Minimum 5 users required.",
      "url": "https://nestnepal.com/zoom/",
      "priceCurrency": "NPR",
      "price": 1875,
      "priceValidUntil": "2026-10-29",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 1875,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "Rs.1,875 per month per user (min. 5 users, billed yearly at Rs.22,500)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 5,
        "unitCode": "MON",
        "description": "Minimum 5 users required"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://nestnepal.com",
        "sameAs": [
          "https://www.facebook.com/nestnepal",
          "https://www.linkedin.com/company/nestnepal"
        ]
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 14,
        "returnMethod": "https://schema.org/ReturnByMail",
        "applicableCountry": "NP",
        "returnFees": "https://schema.org/FreeReturn"
      }
    },
    {
      "@type": "Offer",
      "name": "Zoom Business",
      "description": "Transform team communication & collaboration with Zoom Business. Minimum 10 users required.",
      "url": "https://nestnepal.com/zoom/",
      "priceCurrency": "NPR",
      "price": 2660,
      "priceValidUntil": "2026-10-29",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 2660,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "Rs.2,660 per month per user (min. 10 users, billed yearly at Rs.31,920)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 10,
        "unitCode": "MON",
        "description": "Minimum 10 users required"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://nestnepal.com",
        "sameAs": [
          "https://www.facebook.com/nestnepal",
          "https://www.linkedin.com/company/nestnepal"
        ]
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 14,
        "returnMethod": "https://schema.org/ReturnByMail",
        "applicableCountry": "NP",
        "returnFees": "https://schema.org/FreeReturn"
      }
    },
    {
      "@type": "Offer",
      "name": "Large Meetings - 500 Participants",
      "description": "Host larger meetings with the Large Meetings add-on for up to 500 participants. Zoom Pro or Business required.",
      "url": "https://nestnepal.com/zoom/",
      "priceCurrency": "NPR",
      "price": 5833,
      "priceValidUntil": "2026-10-29",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 5833,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "Rs.5,833 per month per user (billed yearly at Rs.70,000)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "Zoom Pro or Business required"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://nestnepal.com",
        "sameAs": [
          "https://www.facebook.com/nestnepal",
          "https://www.linkedin.com/company/nestnepal"
        ]
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 14,
        "returnMethod": "https://schema.org/ReturnByMail",
        "applicableCountry": "NP",
        "returnFees": "https://schema.org/FreeReturn"
      }
    },
    {
      "@type": "Offer",
      "name": "Large Meetings - 1000 Participants",
      "description": "Expand your reach with the Large Meetings add-on for up to 1000 participants. Zoom Pro or Business required.",
      "url": "https://nestnepal.com/zoom/",
      "priceCurrency": "NPR",
      "price": 12600,
      "priceValidUntil": "2026-10-29",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 12600,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "Rs.12,600 per month per user (billed yearly at Rs.151,200)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "Zoom Pro or Business required"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://nestnepal.com",
        "sameAs": [
          "https://www.facebook.com/nestnepal",
          "https://www.linkedin.com/company/nestnepal"
        ]
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 14,
        "returnMethod": "https://schema.org/ReturnByMail",
        "applicableCountry": "NP",
        "returnFees": "https://schema.org/FreeReturn"
      }
    }
  ]
}
`,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={zoomSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
