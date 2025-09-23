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
  "brand": {
    "@type": "Brand",
    "name": "Microsoft"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "Microsoft Defender for Office 365 (Plan 1)",
      "description": "Enterprise-grade security for small and mid-sized businesses. Billed annually at monthly rate.",
      "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/",
      "priceCurrency": "NPR",
      "price": "3445",
      "availability": "https://schema.org/InStock",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
      },
      "priceValidUntil": "2026-12-31"
    },
    {
      "@type": "Offer",
      "name": "Microsoft Defender for Office 365 (Plan 2)",
      "description": "Advanced endpoint detection, threat analytics, and Microsoft 365 integration. Billed annually at monthly rate.",
      "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/",
      "priceCurrency": "NPR",
      "price": "8490",
      "availability": "https://schema.org/InStock",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "MON",
        "description": "1 license per month, billed annually"
      },
      "priceValidUntil": "2026-12-31"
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
