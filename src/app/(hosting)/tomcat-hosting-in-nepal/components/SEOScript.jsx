import React from "react";

const SEOScript = () => {
  const tomcatHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Tomcat hosting in Nepal",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
        "sku": "Tomcat hosting",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
        "review": {
            "@type": "Review",
            "reviewRating": { "@type": "Rating", "ratingValue": "4.7", "bestRating": "5" },
            "author": { "@type": "Organization", "name": "Nest Nepal" }
        },
             
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "999",
            "highprice": "8999",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={tomcatHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
