const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Defender for Business in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Protect your business in Nepal with Microsoft Defender, from advanced cybersecurity, real-time threat protection, to enterprise-grade endpoint security.",
  "brand": {
    "@type": "Brand",
    "name": "Microsoft"
  },
  "sku": "Microsoft Defender Business",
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
      "name": "Microsoft Defender Business Licenses",
      "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/",
      "priceCurrency": "NPR",
      "lowPrice": "3445",
      "highPrice": "8490",
      "offerCount": "2",
      "offers": [
        {
          "@type": "Offer",
          "name": "Microsoft Defender for Office 365 (Plan 1)",
          "description": "Get enterprise-grade security for small and mid-sized businesses with this Defender plan.",
          "price": "3445",
          "priceCurrency": "NPR",
          "availability": "https://schema.org/InStock",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "EACH"
          },
          "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/"
        },
        {
          "@type": "Offer",
          "name": "Microsoft Defender for Office 365 (Plan 2)",
          "description": "Unlock advanced endpoint detection, threat analytics, and integration with Microsoft 365 using this Defender plan.",
          "price": "8490",
          "priceCurrency": "NPR",
          "availability": "https://schema.org/InStock",
          "eligibleQuantity": {
            "@type": "QuantitativeValue",
            "value": 1,
            "unitCode": "EACH"
          },
          "url": "https://www.nestnepal.com/microsoft-defender-in-nepal/"
        }
      ]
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
