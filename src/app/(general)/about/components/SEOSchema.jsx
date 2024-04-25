import React from "react";

const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What makes Nest Nepal's web hosting services stand out?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal's web hosting services stand out due to our commitment to reliability, security, innovation, and exceptional customer support."
            }
          },
          {
            "@type": "Question",
            "name": "Who are the key individuals behind Nest Nepal's hosting solutions?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The key individuals behind Nest Nepal are experienced professionals in the field of web hosting, including industry experts and dedicated technical staff. Also you can meet our talented team members on our team page of the website."
            }
          },
          {
            "@type": "Question",
            "name": "Can you provide insights into Nest Nepal's company values?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal's company values revolve around integrity, transparency, customer satisfaction, innovation, and continuous improvement to provide the best possible hosting experience."
            }
          },
       {
            "@type": "Question",
            "name": "How does Nest Nepal ensure reliability and security for its clients?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal ensures reliability and security through robust infrastructure, regular maintenance, proactive security measures, and adherence to industry best practices."
            }
          },
       {
            "@type": "Question",
            "name": "What sets Nest Nepal apart from other web hosting providers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal sets itself apart by offering cutting-edge hosting services and technology, personalized customer support, transparent pricing, and a strong commitment to exceeding customer expectations."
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
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
