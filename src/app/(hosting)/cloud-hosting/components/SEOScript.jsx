import React from "react";

const SEOScript = () => {
  const cloudHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Cloud Hosting",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Get the best and fastest cloud hosting in Nepal at an affordable price from Nest Nepal. Enjoy a free domain name, SSL certification, and 99.99% guaranteed uptime with every purchase.",
        "sku": "Cloud Hosting",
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
            "lowprice": "150",
            "highprice": "390",
"offercount": "5"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={cloudHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
