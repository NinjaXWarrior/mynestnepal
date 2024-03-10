import React from "react";

const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
        "@context": "https://schema.org/",
        "@type": "Product","name": "Domains",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
        "sku": "domain",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
                     
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "300",
            "highprice": "1799",
"offercount": "5"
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
