const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Power BI in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Get Power BI Pro and Premium annual subscriptions in Nepal from Nest Nepal. Visualize and analyze your data with Microsoft's leading Business Intelligence tool.",
  "brand": {
    "@type": "Brand",
    "name": "Microsoft"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "isRelatedTo": {
    "@type": "Product",
    "name": "Microsoft 365",
    "url": "https://nestnepal.com/microsoft-office-365/"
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

  "offers": {
    "@type": "AggregateOffer",
    "name": "Power BI Annual Plans (Billed Monthly)",
    "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/",
    "priceCurrency": "NPR",
    "lowPrice": "1950",
    "highPrice": "3340",
    "offerCount": "2",
    "offers": [
      {
        "@type": "Offer",
        "name": "Power BI Pro",
        "description": "Self-service business intelligence with collaboration, sharing, and visualization tools.",
        "price": "23400",
        "priceCurrency": "NPR",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": 1950,
          "priceCurrency": "NPR",
          "billingDuration": 12,
          "billingIncrement": 12,
          "unitText": "month"
        },
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        },
        "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/"
      },
      {
        "@type": "Offer",
        "name": "Power BI Premium",
        "description": "Advanced analytics with AI, large-scale data models, and enterprise-level performance.",
        "price": "40080",
        "priceCurrency": "NPR",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": 3340,
          "priceCurrency": "NPR",
          "billingDuration": 12,
          "billingIncrement": 12,
          "unitText": "month"
        },
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        },
        "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/"
      }
    ]
  }
}      `,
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
