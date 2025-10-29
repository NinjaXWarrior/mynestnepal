const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Power BI in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Get Power BI Pro and Premium subscriptions in Nepal from Nest Nepal. Visualize and analyze your data with Microsoft's leading Business Intelligence tool. Prices are shown per month, billed annually.",
  "sku": "microsoft-power-bi",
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
      "name": "Power BI Pro",
      "description": "Self-service business intelligence with collaboration, sharing, and visualization tools. Billed annually at monthly rate.",
      "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/",
      "priceCurrency": "NPR",
      "price": 1950,
      "priceValidUntil": "2026-12-31",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 1950,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "NPR 1,950 per month per user (billed yearly at NPR 23,400)"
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
      "name": "Power BI Premium",
      "description": "Advanced analytics with AI, large-scale data models, and enterprise-level performance. Billed annually at monthly rate.",
      "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/",
      "priceCurrency": "NPR",
      "price": 3340,
      "priceValidUntil": "2026-12-31",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 3340,
        "priceCurrency": "NPR",
        "billingDuration": 12,
        "billingIncrement": 12,
        "unitText": "month",
        "description": "NPR 3,340 per month per user (billed yearly at NPR 40,080)"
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
  ]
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
