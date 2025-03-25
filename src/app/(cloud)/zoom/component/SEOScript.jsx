const SEOScript = () => {
  const zoomSchema = () => {
    return {
      __html: `
  {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Zoom Solutions Pricing Plans",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Elevate your virtual communion with local expertise and support from Nest Nepal’s Zoom Solutions.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Zoom Solutions",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "review": [{
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "4.7",
      "bestRating": "5"
    },
    "author": {"@type": "Organization", "name": "Nest Nepal"}
  }]
},
  "offers": [
    {
      "@type": "Offer",
      "name": "Zoom Pro",
      "description": "Enhance collaboration and productivity with Zoom Pro.",
      "price": "1820",
      "priceCurrency": "NPR",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 5,
        "unitText": "Users (minimum)"
      },
      "url": "https://nestnepal.com/zoom/"
    },
    {
      "@type": "Offer",
      "name": "Zoom Business",
      "description": "Transform team communication & collaboration with Zoom Business.",
      "price": "2660",
      "priceCurrency": "NPR",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 10,
        "unitText": "Users (minimum)"
      },
      "url": "https://nestnepal.com/zoom/"
    },
    {
      "@type": "Offer",
      "name": "Large Meetings - 500 Participants",
      "description": "Host larger meetings with this Large Meetings add-on.",
      "price": "5833",
      "priceCurrency": "NPR",
      "additionalProperty": {
        "@type": "PropertyValue",
        "name": "Requirement",
        "value": "Zoom Pro or Business Required"
      },
      "url": "https://nestnepal.com/zoom/"
    },
    {
      "@type": "Offer",
      "name": "Large Meetings - 1000 Participants",
      "description": "Expand your reach with this Large Meetings add-on.",
      "price": "12600",
      "priceCurrency": "NPR",
      "additionalProperty": {
        "@type": "PropertyValue",
        "name": "Requirement",
        "value": "Zoom Pro or Business Required"
      },
      "url": "https://nestnepal.com/zoom/"
    }
  ]
}
   `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={zoomSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
