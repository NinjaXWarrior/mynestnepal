const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Power BI Pro – Monthly Subscription in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Buy Power BI Pro in Nepal with Nest Nepal. Access powerful dashboards, data analytics, and real-time insights, all backed by expert local support.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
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
  "offers": {
    "@type": "Offer",
    "url": "https://www.nestnepal.com/power-bi",
    "priceCurrency": "NPR",
    "price": "1950",
    "priceValidUntil": "2025-12-31",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": 1950,
      "priceCurrency": "NPR",
      "billingDuration": 1,
      "billingIncrement": 1,
      "unitText": "month"
    },
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": {
      "@type": "Organization",
      "name": "Nest Nepal"
    }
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
