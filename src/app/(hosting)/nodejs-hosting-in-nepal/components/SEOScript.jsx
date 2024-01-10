import React from "react";

const SEOScript = () => {
  const nodejsHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "Node js hosting in Nepal",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Deploy Nodejs application or website with Nest Nepal in few minutes. Whether you're looking for nodejs hosting in Nepal or mern stack hosting in Nepal, You can begin with basic nodejs hosting and scale up to dedicated servers as your requirement grows.",
        "sku": "Node js hosting",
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
            "lowprice": "150",
            "highprice": "390",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={nodejsHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
