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
      "name": "How can I get a domain name in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Register a domain for the most affordable rate in Nepal with Nest Nepal. Domain registration in Nepal with 1-click payment and automatic registration."
      }
    },
    {
      "@type": "Question",
      "name": "What is a domain name?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A domain name is basically your website's address on the internet. For example, our domain “nestnepal.com” is how people find us online. Think of it like your house address, but for websites. Without it, nobody would know where to find you."
      }
    },
    {
      "@type": "Question",
      "name": "How can I change my domain name servers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide full DNS control for our domain clients. You can change the nameservers in your account by selecting the domain you want to update. Under the “Manage Nameservers” section, you can modify your nameservers easily from there."
      }
    },
    {
      "@type": "Question",
      "name": "What will happen if I don't renew my domain name?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After 21 days from the domain’s expiration date, the domain name cannot be renewed at the regular price. It will go up for auction and anyone can purchase that domain."
      }
    },
    {
      "@type": "Question",
      "name": "I cannot register the domain name despite its availability. What should I do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can contact us via live chat or generate a support ticket in our Customer Portal. We’ll help you resolve the issue."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any fees for transferring a domain to Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, a transfer fee (same as the domain registration fee) applies when you request a transfer. We’ll also add one extra year to your current expiry date at no additional cost."
      }
    },
    {
      "@type": "Question",
      "name": "Can you change my DNS for me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you purchased your domain from us, yes, we can change your DNS upon request. If your domain is registered elsewhere, please contact your registrar with the nameservers provided in your welcome email. Most registrars also allow you to make these changes through their control panel."
      }
    },
    {
      "@type": "Question",
      "name": "Do you have a money-back guarantee for domain transfers, or what happens if the transfer fails?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If your domain transfer fails or is cancelled for any reason, we’ll instantly credit your customer advance account with the full amount you paid; no questions asked."
      }
    },
    {
      "@type": "Question",
      "name": "Do you host international domain names?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we host all international domain names. Any domain extension can be hosted on our servers."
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
