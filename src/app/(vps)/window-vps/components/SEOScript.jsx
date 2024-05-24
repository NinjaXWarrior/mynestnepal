import React from "react";

const SEOScript = () => {
  const nepalVpsHostingSchema = () => {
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
                 "addressLocality": "Lalitpur",
                 "postalCode": "44600",
                 "streetAddress": "Bhanimandal, Lalitpur",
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
               "url": "https://nestnepal.com/"
           },
         {
         "@type": "Product","name": "Windows VPS",
                       "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
                       "description": "Buy Windows VPS hosting in Nepal at Rs. 3475 per month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM & storage with 24/7 Support.",
                       "sku": "windows-vps",
                       "brand": { "@type": "Brand", "name": "Nest Nepal" },
                      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "3475",
            "highprice": "17599",
"offercount": "5"
        }
       }
        ]
       }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={nepalVpsHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
