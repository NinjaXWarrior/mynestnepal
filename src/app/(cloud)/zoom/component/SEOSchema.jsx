const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Where can I buy genuine Adobe products in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You can buy 100% authentic Adobe software in Nepal from Nest Nepal, an authorized reseller offering Acrobat Premiere, Photoshop, Creative Cloud, Illustrator, and InDesign with genuine licensing and local support."
    }
  },{
    "@type": "Question",
    "name": "What is the price of Adobe Creative Cloud in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "The price of Adobe Creative Cloud in Nepal varies depending on the subscription plan (monthly or annual) and the specific applications you need. Contact Nest Nepal for the latest pricing and exclusive local discounts."
    }
  },{
    "@type": "Question",
    "name": "Do you provide a lifetime license for Adobe software in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Adobe primarily offers subscription-based plans, but some versions like Adobe Acrobat Pro and specific enterprise solutions may have one-time purchase options. Contact Nest Nepal to check available licensing options."
    }
  },{
    "@type": "Question",
    "name": "Can I get a discount on Adobe software in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, Nest Nepal frequently offers discounts and special deals on Adobe products for businesses, students, and professionals in Nepal. Visit our website or contact us for current offers."
    }
  },{
    "@type": "Question",
    "name": "How do I activate Adobe products after purchase?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Once you purchase Adobe software from Nest Nepal, you will receive an official license key and activation instructions. We also provide free installation support if needed."
    }
  },{
    "@type": "Question",
    "name": "Do I need an internet connection to use Adobe software?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Most Adobe applications require internet access for activation and updates, but many apps like Photoshop and Premiere Pro can be used offline once installed."
    }
  },{
    "@type": "Question",
    "name": "Can I use Adobe products on multiple devices?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, with an Adobe Creative Cloud subscription, you can install Photoshop, Illustrator, and other apps on multiple devices but can only use them on one device at a time."
    }
  },{
    "@type": "Question",
    "name": "Do you provide customer support for Adobe software in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Absolutely! Nest Nepal offers expert customer support for all our Adobe products, including installation help, activation guidance, and troubleshooting assistance."
    }
  },{
    "@type": "Question",
    "name": "Why should I buy Adobe products from Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal is a trusted Adobe reseller in Nepal. So, we offer 100% genuine Adobe licenses with affordable pricing and local discounts. We also offer local customer support and installation help. There’s no need to worry about payment as we also provide safe and secure payment options."
    }
  }]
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
