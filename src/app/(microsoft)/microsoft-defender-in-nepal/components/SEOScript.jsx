const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Defender for Business in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Protect your business in Nepal with Microsoft Defender. Advanced cybersecurity, real-time threat protection, and enterprise-grade endpoint security. Prices are shown per month, billed annually.",
  "sku": "microsoft-defender-business",
  "category": "SoftwareApplication",
  "brand": {
    "@type": "Brand",
    "name": "Microsoft"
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
      "name": "Microsoft Defender for Office 365 (Plan 1)",
      "description": "Enterprise-grade security for small and mid-sized businesses. Billed annually at monthly rate.",
      "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/",
      "priceCurrency": "NPR",
      "price": 3445,
      "priceValidUntil": "2026-12-31",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 3445,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "NPR 3,445 per month per user (billed yearly at NPR 41,340)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://www.nestnepal.com",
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
      "name": "Microsoft Defender for Office 365 (Plan 2)",
      "description": "Advanced endpoint detection, threat analytics, and Microsoft 365 integration. Billed annually at monthly rate.",
      "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/",
      "priceCurrency": "NPR",
      "price": 8490,
      "priceValidUntil": "2026-12-31",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 8490,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "NPR 8,490 per month per user (billed yearly at NPR 101,880)"
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
      },
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://www.nestnepal.com",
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
  ],
  "isRelatedTo": {
    "@type": "Product",
    "name": "Microsoft 365 in Nepal",
    "url": "https://nestnepal.com/microsoft-office-365/"
  }
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
