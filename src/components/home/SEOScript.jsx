import React from "react";

const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org",
        "@graph": [
           {
             "@type":"Organization",
             "name":"Nest Nepal | Web Hosting Nepal",
             "url": "https://nestnepal.com/",
             "logo":"https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
       
             "address" : {
                 "@type": "PostalAddress",
                 "addressCountry": "NP",
                 "addressLocality": "Kathmandu",
                 "postalCode": "44600",
                 "streetAddress": "Birendrachowk, Kathmandu",
                 "addressRegion": "NP "
             },
             "contactPoint" : {
                 "@type" : "ContactPoint",
                 "telephone" : "+977-981-511-1199",
                 "contactType" : "Customer Service"
             },
             "sameAs" : [
         "https://www.facebook.com/nestnepalofficial",
         "https://twitter.com/nestnepal",
         "https://www.linkedin.com/company/nestnepalofficial/",
         "https://www.instagram.com/nestnepalofficial/"
             ]
           },
           {
               "@type": "WebSite",
               "name": "Nest Nepal | Best Web Hosting in Nepal",
               "url": "https://www.nestnepal.com/"
           },
         {
         "@type": "Product","name": "hosting",
                       "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
                       "description": "Best webhosting in Nepal - Nest Nepal",
                       "sku": "nestnepal",
                       "brand": { "@type": "Brand", "name": "Nest Nepal" },
                       "review": {
                           "@type": "Review",
                           "reviewRating": { "@type": "Rating", "ratingValue": "4.7", "bestRating": "5" },
                           "author": { "@type": "Organization", "name": "Nest Nepal" }
                       },
                            
                       "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" }
       }
        ]
       },
       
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
