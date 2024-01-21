import React from "react";

const SEOScript = () => {
  const wordpressHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Wordpress Hosting in Nepal",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99.99% guaranteed uptime.",
        "sku": "Wordpress Hosting",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
        "review": {
            "@type": "Review",
            "reviewRating": { "@type": "Rating", "ratingValue": "4.6", "bestRating": "5" },
            "author": { "@type": "Organization", "name": "Nest Nepal" }
        },
             
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "2499",
            "highprice": "9999",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={wordpressHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
