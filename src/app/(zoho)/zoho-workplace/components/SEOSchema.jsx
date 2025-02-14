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
            "name": "What is Zoho Workplace?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zoho Workplace is a comprehensive suite of cloud-based productivity and collaboration tools offered by Zoho. It includes various applications such as email, document management, spreadsheets, presentations, video conferencing, and more, designed to enhance productivity and streamline communication within organizations."
            }
          },
          {
            "@type": "Question",
            "name": " Is Nest Nepal an authorized reseller for Zoho products?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal is an authorized reseller for Zoho products. As an authorized reseller, they have the expertise to provide and support Zoho solutions to businesses in Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "What are the advantages of purchasing Zoho products through Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "By purchasing Zoho products through Nest Nepal, you can benefit from our specialized knowledge and support in implementing and integrating Zoho solutions. We can assist you in selecting the right Zoho products for your business and provide ongoing technical support."
            }
          },
          {
            "@type": "Question",
            "name": " Can Nest Nepal help with the setup and configuration of Zoho applications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our technical support team at Nest Nepal can assist you with the setup and configuration of Zoho applications. Our team has experience in deploying and customizing Zoho solutions to meet your specific business requirements."
            }
          },
       {
            "@type": "Question",
            "name": "Does Nest Nepal offer training and onboarding support for Zoho products?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal provides training and onboarding support for Zoho products. We can help your team understand and effectively utilize Zoho applications through training sessions and guidance during the implementation process."
            }
          },
       {
            "@type": "Question",
            "name": "Can Nest Nepal provide consultation on selecting the right Zoho products for my business?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely, Nest Nepal offers consultation services to help you choose the most suitable Zoho products for your business needs. We can analyze your requirements and provide recommendations on the Zoho applications that will optimize your productivity and efficiency."
            }
          },
       {
            "@type": "Question",
            "name": "Can Nest Nepal assist with data migration to Zoho applications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal can assist you with the migration of your existing data to Zoho applications. Our team can help you securely transfer your data from legacy systems or other platforms to the relevant Zoho applications."
            }
          },
       {
            "@type": "Question",
            "name": "Does Nest Nepal offer ongoing technical support for Zoho products?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal provides ongoing technical support for Zoho products. We are available to address any technical issues, answer questions, and provide assistance to ensure the smooth operation of your Zoho applications."
            }
          },
       {
            "@type": "Question",
            "name": "Can Nest Nepal help integrate Zoho applications with other systems or third-party software?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely Yes, Nest Nepal has expertise in integrating and customer Zoho applications with other systems and third-party software. We can assist in connecting Zoho applications with your existing infrastructure, CRM systems, or other tools for seamless data flow and process automation."
            }
          },
       {
            "@type": "Question",
            "name": "Does Nest Nepal offer competitive pricing for Zoho products?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal provides competitive pricing for Zoho products. As an authorized reseller, we can offer favorable pricing options for Zoho solutions, ensuring you receive value for your investment."
            }
          },
       {
            "@type": "Question",
            "name": "Does Zoho Workplace include video conferencing capabilities?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Zoho Workplace includes Zoho Meeting, a video conferencing and webinar solution. It offers features such as screen sharing, chat, recording, and participant management, allowing you to conduct virtual meetings and collaborate with team members and clients."
            }
          },
       {
            "@type": "Question",
            "name": "How can I contact Nest Nepal to discuss purchasing Zoho products?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can contact Nest Nepal through their website or reach out to their sales team directly via phone or email. We will be happy to discuss your requirements and provide guidance on purchasing Zoho products for your organization."
            }
          },
       {
            "@type": "Question",
            "name": " What is the pricing structure for Zoho Workplace?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers different pricing plans for Zoho Workplace based on the number of users and the features required. The pricing is typically based on a subscription model, and you can choose the plan that best fits your organization's needs. For detailed pricing information, please visit Zoho Workplace's page on our website or contact the sales team."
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
