const SEOScript = () => {
  const gSuiteSchema = () => {
    return {
      __html: `
      {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Google Cloud Console – Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Unlock the power of cloud management with Google Cloud Console in Nepal with Nest Nepal. Optimize your online presence with robust tools and seamless control over your Google Cloud Platform resources, designed for your business needs.",
  "sku": "gcp",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "category": "CloudService",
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
      "url": "https://nestnepal.com/google-cloud/",
      "price": 0,
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": 0,
        "priceCurrency": "NPR",
        "description": "Pricing depends on your specific Google Cloud requirements. Contact Nest Nepal for a custom quote."
      },
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Nest Nepal",
        "url": "https://nestnepal.com/",
        "sameAs": [
          "https://www.facebook.com/nestnepalofficial/",
          "https://www.linkedin.com/company/nestnepalofficial"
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
      dangerouslySetInnerHTML={gSuiteSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
