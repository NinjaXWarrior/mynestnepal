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
  "offers": [
    {
      "@type": "Offer",
      "name": "Power BI Pro",
      "description": "Self-service business intelligence with collaboration, sharing, and visualization tools. Billed annually at monthly rate.",
      "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/",
      "priceCurrency": "NPR",
      "price": "1950",
      "availability": "https://schema.org/InStock",
      "priceValidUntil": "2026-12-31",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
      }
    },
    {
      "@type": "Offer",
      "name": "Power BI Premium",
      "description": "Advanced analytics with AI, large-scale data models, and enterprise-level performance. Billed annually at monthly rate.",
      "url": "https://nestnepal.com/microsoft-power-bi-in-nepal/",
      "priceCurrency": "NPR",
      "price": "3340",
      "availability": "https://schema.org/InStock",
      "priceValidUntil": "2026-12-31",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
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
