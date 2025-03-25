const SEOScript = () => {
  const biginSchema = () => {
    return {
      __html: `
 {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Zoho Bigin in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Simplify your sales, track your leads & automate your workflows with Nest Nepal’s Bigin Services today.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Zoho-Bigin",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "offers": {
    "@type": "AggregateOffer",
    "name": "Zoho Bigin CRM Annual Plans",
    "url": "https://nestnepal.com/zoho-bigin/",
    "priceCurrency": "NPR",
    "lowPrice": "980",
    "highPrice": "2520",
    "offerCount": "3",
    "offers": [
      {
        "@type": "Offer",
        "name": "Bigin Express",
        "description": "Affordable CRM solution for small teams and growing businesses.",
        "price": "980",
        "priceCurrency": "NPR",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        },
        "discount": "50% Savings",
        "url": "https://nestnepal.com/zoho-bigin/"
      },
      {
        "@type": "Offer",
        "name": "Bigin Premier",
        "description": "Advanced CRM solution for scaling businesses with automation and customization.",
        "price": "1680",
        "priceCurrency": "NPR",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        },
        "discount": "50% Savings",
        "url": "https://nestnepal.com/zoho-bigin/"
      },
      {
        "@type": "Offer",
        "name": "Bigin 360",
        "description": "Enterprise-grade CRM with premium features for large teams and high-volume operations.",
        "price": "2520",
        "priceCurrency": "NPR",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 12,
          "unitCode": "MON"
        },
        "discount": "50% Savings",
        "url": "https://nestnepal.com/zoho-bigin/"
      }
    ]
  }
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={biginSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
