import React from "react";

const SEOScript = () => {
  const gSuiteSchema = () => {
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
         "@type": "Product","name": "Google Workspace",
                       "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
                       "description": "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
                       "sku": "g-suite",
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
                           "lowprice": "499",
                           "highprice": "2999",
             "offercount": "5"
                       }
       }
        ]
       },
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={gSuiteSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
