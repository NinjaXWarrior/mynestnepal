import React from "react";

const SEOScript = () => {
  const ecommerceHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "eCommerce Hosting in Nepal",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
        "sku": "ecommerce Hosting",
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
            "lowprice": "1099",
            "highprice": "2099",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={ecommerceHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
