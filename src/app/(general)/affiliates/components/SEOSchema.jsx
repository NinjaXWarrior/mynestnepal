import React from "react";

const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How do I sign up to become an affiliate?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Signing up is completely free. Just visit the Affiliate page, create your account, and you’ll instantly receive a unique referral link to start promoting Nest Nepal."
    }
  },{
    "@type": "Question",
    "name": "What commission will I earn per referral?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You earn a flat 10% commission on every hosting sale made through your link, which can amount to up to रु.7,250 for each qualified signup."
    }
  },{
    "@type": "Question",
    "name": "How long does the referral tracking last?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal uses a 90-day tracking cookie with last‑click attribution, so you’ll get credit for any conversion that happens within three months of the initial click."
    }
  },{
    "@type": "Question",
    "name": "When are my commissions released?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Earned commissions enter a 14‑day maturation period after the customer’s signup, after which your balance becomes payable."
    }
  },{
    "@type": "Question",
    "name": "What payment methods are supported?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Payouts can be made to your preferred eSewa, Khalti, IMEPay wallet, or directly to any bank account of your choice."
    }
  },{
    "@type": "Question",
    "name": "Where can I find promo materials and templates?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Once you join, you’ll receive a welcome email containing all the ready-made templates and banners. You can also access them anytime via the “Resources” section on your affiliate dashboard."
    }
  },{
    "@type": "Question",
    "name": "Is there any limit to how much I can earn?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "There’s no cap- earnings are unlimited, so the more you refer, the more you can make."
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
