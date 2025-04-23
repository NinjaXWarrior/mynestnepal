const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Copilot Yearly Subscription – Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Get Microsoft Copilot with a yearly subscription in Nepal. Boost productivity with AI across Microsoft 365 apps—available through Nest Nepal, a trusted Microsoft Partner in Nepal.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Microsoft Copilot",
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
    "url": "https://www.nestnepal.com/copilot",
    "priceCurrency": "NPR",
    "price": "54230",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": 54230,
      "priceCurrency": "NPR",
      "billingDuration": 12,
      "billingIncrement": 12,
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
