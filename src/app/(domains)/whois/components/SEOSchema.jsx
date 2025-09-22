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
      "name": "What is a Whois domain lookup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Whois lookup lets you see who owns a domain, when it was registered, and when it expires."
      }
    },
    {
      "@type": "Question",
      "name": "What does the Whois domain database contain?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It shows the domain’s owner, contact info, registrar, nameservers, and registration dates—basically a public record for websites."
      }
    },
    {
      "@type": "Question",
      "name": "What is a Whois IP lookup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Whois IP lookup gives info about an IP address, like which organization it belongs to and how to contact them."
      }
    },
    {
      "@type": "Question",
      "name": "How do I conduct a Whois search?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Just type a domain or IP into the search box, and the system will show you the latest Whois record."
      }
    },
    {
      "@type": "Question",
      "name": "How do I keep my Whois information updated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keep your domain info current by updating it with your registrar—they’ll make sure it’s reflected in the Whois database."
      }
    },
    {
      "@type": "Question",
      "name": "What steps can I take to ensure my domain privacy is protected?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Many registrars offer privacy protection to hide your personal info in Whois results. Check with your registrar for options."
      }
    },
    {
      "@type": "Question",
      "name": "Why are some entries hidden in my Whois Domain lookup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some details may be hidden if privacy protection is used, or if registries are following data privacy laws."
      }
    },
    {
      "@type": "Question",
      "name": "My information doesn't match the Whois results, how do I change it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contact your registrar to update your details. Changes usually appear in the Whois database within 24–48 hours."
      }
    },
    {
      "@type": "Question",
      "name": "Can I register for new domains via Whois domain lookup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Use Whois to check if a domain is free. If it’s available, you can register it right away through your registrar."
      }
    },
    {
      "@type": "Question",
      "name": "How do I find available domains through the Whois database?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Search for your desired domain in Whois to see if it’s available. Repeat with other names to build a list of options."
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
