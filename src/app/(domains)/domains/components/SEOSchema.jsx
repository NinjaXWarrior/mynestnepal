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
            "name": "How can I get domain name in Nepal ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Register a Domain for the Most Affordable rate in Nepal with Nest Nepal. Domain Registration in Nepal with 1-click payment & Automatic Registration."
            }
          },
          {
            "@type": "Question",
            "name": "What is a domain name?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A domain name is a unique name that identifies a website. For example, the domain name of Nest Nepal Web Hosting is “nestnepal.com” Each website has a domain name that serves as an address, which is used to access the website."
            }
          },
          {
            "@type": "Question",
            "name": "How can I change my domain name servers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We provide full DNS control for our domain client. You can change the nameserver in your account and select the domain you want to change. There you can see the “Manage nameservers” section and you can manage your nameservers from there."
            }
          },
          {
            "@type": "Question",
            "name": "What will happen if I don't renew my domain names?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "After 21 days before the domain’s expiration date, the domain name cannot be renewed at the regular price. The domain will go up for auction and anyone can buy that domain."
            }
          },
          {
            "@type": "Question",
            "name": "I cannot register the domain name despite its availability. What should I do?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can contact us via live chat or generate a support ticket on our Customer Portal. We will be helping you with the problem."
            }
          }, 
          {
            "@type": "Question",
            "name": "Are there any fees for transferring a domain to Nest Nepal ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, a transfer fee (same amount as the domain registration fee) will be applied when you request the domain to be transferred. For all that we will add one year to the current expiry date of your domain name for no additional cost."
            }
          },
          {
            "@type": "Question",
            "name": "Can you change my DNS for me?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If you have purchased your domain name from us, yes we can do this for you upon request? If you didn’t purchase your domain from us, we are not able to change your nameservers since we don’t have access to the control where you have registered your domain. Please contact the place you bought it from and provide them with the name servers in your welcome email and they should be able to make the changes for you. From most domain registrars, you can do this yourself using the company’s control panel."
            }
          },
          {
            "@type": "Question",
            "name": "Do you have any money back guarantee for domain transfers or what will happen if the transfer fails?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If you have purchased your domain name from us, yes we can do this for you upon request? If for any reason, your domain transfer fails or is cancelled, we will instantly credit your customer advance account with the complete amount that you paid for such transfer, no questions asked."
            }
          },
          {
            "@type": "Question",
            "name": "Do you host international domain names?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer hosting for ALL international domain names. Any kind of domain name can be hosted on our servers."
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
