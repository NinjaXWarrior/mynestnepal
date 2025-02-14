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
            "name": "What is Zoho Mail?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zoho Mail is an email hosting solution provided by Zoho. It offers a secure and reliable platform for businesses to manage their email accounts, calendars, contacts, and tasks. Zoho Mail can be accessed through webmail, mobile apps, and desktop clients."
            }
          },
          {
            "@type": "Question",
            "name": "What are the benefits of using Zoho Mail?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zoho Mail offers several benefits, including: Professional email accounts: You can create custom email addresses with your domain name for a more professional appearance. Collaboration tools: Collaborate seamlessly with colleagues through shared calendars, document editing, and real-time communication. Enhanced productivity: Access your emails, documents, and other tools from anywhere, at any time, on any device. Security and privacy: Zoho prioritizes data security and provides features like encryption, spam filters, and privacy controls to protect your information."
            }
          },
          {
            "@type": "Question",
            "name": "Can I use my existing domain with Zoho Mail?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can use your existing domain with Zoho Mail. Zoho and Nest Nepal provides instructions and support to help you set up your domain and configure it to work with Zoho Mail. This allows you to continue using your professional email addresses with your preferred domain."
            }
          },
          {
            "@type": "Question",
            "name": "Can I access Zoho Mail from mobile devices?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Zoho Mail offers mobile apps for both iOS and Android devices. You can download the Zoho Mail app from the respective app stores and access your emails, calendars, and contacts on the go."
            }
          },
      {
            "@type": "Question",
            "name": "Does Zoho Mail provide a web-based interface?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Zoho Mail offers a web-based interface known as Zoho Mail Lite. It provides a user-friendly interface accessible through any web browser, allowing you to manage your emails, folders, settings, and other features conveniently."
            }
          },
      {
            "@type": "Question",
            "name": "Can I integrate Zoho Mail with other applications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Zoho Mail offers integration capabilities with various third-party applications and services. It allows you to connect with popular tools like CRM systems, project management software, and more, enabling seamless data exchange and workflow automation.."
            }
          },
      {
            "@type": "Question",
            "name": "What is the pricing structure for Zoho Mail?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers different pricing plans for Zoho Mail based on the number of users and the features required. The pricing is typically based on a subscription model, and you can choose the plan that best fits your organization's needs. For detailed pricing information, please visit Zoho Mail’s page on our website or contact the sales team."
            }
          },
      {
            "@type": "Question",
            "name": "Does Nest Nepal offer technical support for Zoho Mail?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal provides ongoing technical support for Zoho Mail. We are available to address any technical issues, answer questions, and provide assistance to ensure the smooth operation of your Zoho mail."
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
