import React from "react";

const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is Microsoft 365?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Microsoft 365 is a suite of cloud-based productivity tools, including apps like Word, Excel, PowerPoint, and collaboration services, offered by Microsoft."
            }
          },
          {
            "@type": "Question",
            "name": "How can I purchase Microsoft 365 in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can purchase Microsoft 365 subscriptions in Nepal through authorized Microsoft partner Nest Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "What are the key features of Microsoft 365 for businesses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Microsoft 365 for businesses offers features like email hosting, online collaboration, cloud storage, and security tools to enhance productivity and communication."
            }
          },
          {
            "@type": "Question",
            "name": "Is Microsoft 365 suitable for small businesses in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Microsoft 365 is suitable for small businesses in Nepal, providing scalable solutions for communication, collaboration, and productivity."
            }
          },
          {
            "@type": "Question",
            "name": "Are there Microsoft 365 training programs available in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can find Microsoft 365 training programs and resources in Nepal to help users make the most of the software suite."
            }
          }, 
          {
            "@type": "Question",
            "name": "Can I use Microsoft 365 on multiple devices in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Microsoft 365 subscriptions typically allow users to install and use the software on multiple devices, providing flexibility in Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "What security features does Microsoft 365 offer for businesses in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Microsoft 365 provides advanced security features such as threat protection, data loss prevention, and identity management to safeguard business data in Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "Is Microsoft 365 suitable for remote work in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Microsoft 365's collaboration tools, cloud storage, and communication features make it well-suited for remote work scenarios in Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "What support options are available for Microsoft 365 users in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Microsoft offers online support, documentation, and community forums for Microsoft 365 users in Nepal. Additionally, Nest Nepal provide support services for users 24/7."
            }
          },
          {
            "@type": "Question",
            "name": "Can I customize Microsoft 365 plans for my business needs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Microsoft 365 plans are often customizable to suit the specific needs and size of your business in Nepal. You can consult with Nest Nepal support team or check nestnepal.com website for further information about Microsoft 365 plans."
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
