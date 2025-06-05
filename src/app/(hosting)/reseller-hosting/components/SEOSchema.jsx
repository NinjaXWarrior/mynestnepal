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
        "text": "Reseller hosting allows individuals or businesses to start their own web hosting company by purchasing server space from a hosting provider and reselling it under their brand. It enables creating and managing multiple hosting accounts, offering custom packages, and setting pricing—without managing hardware. It's ideal for web developers, agencies, and entrepreneurs seeking recurring revenue."
      }
    },
    {
      "@type": "Question",
      "name": "Can I brand the hosting services under my own name?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal’s reseller hosting is fully white-labeled, allowing complete branding under your business name. You can customize the control panel, use your logo and domain, and offer tailored hosting plans to your clients for a seamless experience."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of performance can my clients expect?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your clients can expect high-performance hosting with fast load times, SSD storage, advanced caching, and reliable uptime. Nest Nepal’s infrastructure ensures smooth user experiences, even during traffic spikes."
      }
    },
    {
      "@type": "Question",
      "name": "Why does my website show HTTP instead of HTTPS, and how do I fix it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If your site shows HTTP, it lacks SSL security. To fix this, install an SSL certificate—available through Nest Nepal—and configure your server or CMS to redirect HTTP to HTTPS. This improves security and SEO."
      }
    },
    {
      "@type": "Question",
      "name": "Can I change my billing cycle after purchase?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can. To switch from an annual to a different billing cycle, contact Nest Nepal’s support team via ticket, chat, email, or phone. They’ll guide you through the billing adjustment process."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden charges with Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Nest Nepal only applies the mandatory 13% VAT as a VAT-registered company. There are no additional hidden fees, ensuring transparent pricing."
      }
    },
    {
      "@type": "Question",
      "name": "What type of control panel is included?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every reseller hosting plan includes the cPanel control panel for free. It’s user-friendly and allows easy management of websites, emails, databases, and more."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Entry Process (EP) in hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Entry Process (EP) refers to the number of simultaneous processes a hosting account can handle. Each visit or script run uses one EP. If limits are exceeded, new requests may be delayed. Plans should be chosen based on traffic needs."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide daily backups for reseller accounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal provides automated daily backups for website files, emails, and databases. Data can be easily restored in case of loss or emergencies, ensuring peace of mind."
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
