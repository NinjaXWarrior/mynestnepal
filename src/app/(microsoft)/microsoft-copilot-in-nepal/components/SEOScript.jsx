const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Microsoft Copilot Yearly Subscription – Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/your-image-id/public",
  "description": "Get Microsoft Copilot with a yearly subscription in Nepal. Boost productivity with AI across Microsoft 365 apps, available through Nest Nepal, a trusted Microsoft Partner in Nepal.",
  "brand": {
    "@type": "Brand",
    "name": "Microsoft"
  },
  "sku": "microsoft-copilot-yearly",
  "category": "SoftwareApplication",
  "isAccessoryOrSparePartFor": {
    "@type": "Product",
    "name": "Microsoft 365"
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
    "url": "https://www.nestnepal.com/copilot",
    "priceCurrency": "NPR",
    "price": "54230",
    "priceValidUntil": "2025-12-31",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": 54230,
      "priceCurrency": "NPR",
      "billingDuration": 12,
      "billingIncrement": 12,
      "unitText": "year",
      "referenceQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      },
      "description": "Equivalent to NPR 4,519 per month (billed yearly at NPR 54,230)"
    },
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": {
      "@type": "Organization",
      "name": "Nest Nepal",
      "url": "https://www.nestnepal.com",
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
