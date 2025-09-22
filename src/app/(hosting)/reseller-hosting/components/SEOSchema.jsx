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
      "name": "What is Reseller Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reseller hosting allows you to start your own web hosting business without buying servers or managing hardware. You purchase hosting resources from Nest Nepal and resell them under your own brand, creating custom packages and managing client accounts."
      }
    },
    {
      "@type": "Question",
      "name": "Can I brand the hosting services under my own name?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, all Nest Nepal reseller hosting plans are fully white-labeled. You can use your own logo, domain, and branding so that clients only see your company name."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of performance can my clients expect?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Clients get fast and reliable hosting with SSD storage, advanced caching, high uptime, and smooth performance even during traffic spikes."
      }
    },
    {
      "@type": "Question",
      "name": "Why does my website show HTTP instead of HTTPS, and how do I fix it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "HTTP appears when your site lacks an SSL certificate. You can install a free or premium SSL through Nest Nepal and configure your server or CMS to redirect HTTP traffic to HTTPS for better security and SEO."
      }
    },
    {
      "@type": "Question",
      "name": "Can I change my billing cycle after purchase?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, billing cycles can be changed anytime. Contact support via chat, email, or ticketing to update your cycle without affecting your services."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden charges with Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, Nest Nepal applies only the mandatory 13% VAT. There are no hidden fees, ensuring transparent pricing."
      }
    },
    {
      "@type": "Question",
      "name": "What type of control panel is included?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All reseller hosting plans include cPanel at no extra cost, allowing easy management of websites, emails, databases, and more."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Entry Process (EP) in hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Entry Process (EP) refers to the number of simultaneous processes a hosting account can handle. Each visitor request uses one EP, and reaching the limit can temporarily delay new requests. Choosing the right plan ensures smooth performance."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide daily backups for reseller accounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, daily backups are automatically performed for all reseller accounts, covering website files, emails, and databases, enabling quick restoration in case of accidental loss."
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
