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
      "name": "What is a Microsoft Partner in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Microsoft Partner in Nepal is a certified organization authorized to sell, deploy, and support Microsoft products like Microsoft 365, Copilot, Defender, Power BI, and Office LTSC. Partners like Nest Nepal meet Microsoft’s global standards, ensuring genuine software, local support, and access to Microsoft resources. This guarantees that Nepali businesses get secure, compliant, and fully licensed Microsoft solutions with expert guidance."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I buy Microsoft 365 from a certified Microsoft Partner in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Buying Microsoft 365 from a certified partner ensures you get official licensing, Nepali billing, and full onboarding support. Microsoft Partners like Nest Nepal help you set up user accounts, email, Teams, and admin controls. You avoid the risks of counterfeit software or unsupported resellers while gaining access to a reliable local support team."
      }
    },
    {
      "@type": "Question",
      "name": "Is Nest Nepal a verified Microsoft Partner in Kathmandu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal is a verified Microsoft Partner based in Kathmandu, offering genuine Microsoft products and services to businesses, schools, and developers across Nepal. We specialize in Microsoft 365 subscriptions, Office LTSC activation, Defender deployment, and Microsoft Copilot integration, which are supported by localized billing, licensing, and expert consulting."
      }
    },
    {
      "@type": "Question",
      "name": "What Microsoft products can I purchase from a partner like Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Through Nest Nepal, you can buy Microsoft 365 Business or Enterprise plans, Copilot for Microsoft 365, Microsoft Defender for Business, Office LTSC (offline version), and Power BI. As a Microsoft Partner, we provide localized pricing, license activation, and consultation to help you choose the right tools based on your business size, security needs, or digital maturity."
      }
    },
    {
      "@type": "Question",
      "name": "Can Microsoft Partners in Nepal help me install and manage Microsoft 365?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Microsoft Partners provide full setup and migration support for Microsoft 365. This includes creating your organization’s domain-based email, transferring data from other providers like Google Workspace or Zoho, setting up Teams and OneDrive, and managing users via the admin center. You get a complete, secure setup tailored to Nepali businesses or institutions."
      }
    },
    {
      "@type": "Question",
      "name": "Do Microsoft Partners in Nepal support Copilot for Microsoft 365?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Microsoft Partners like Nest Nepal offer Copilot licensing and activation for businesses in Nepal. We help you enable AI features in Word, Excel, PowerPoint, and Outlook—ensuring your team is ready to use GPT-powered tools to work faster and smarter. Whether you’re a startup, corporate team, or developer, we tailor Copilot onboarding to your needs."
      }
    },
    {
      "@type": "Question",
      "name": "Can I buy Microsoft Defender for Business through a Microsoft Partner in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal provides Microsoft Defender for Business and Defender for Endpoint licenses with local pricing and deployment support. We help you protect devices, servers, and users with next-gen antivirus, automated threat detection, and endpoint security, which is ideal for banks, remote teams, or compliance-focused businesses in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Do Microsoft Partners offer Office LTSC for offline environments in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Microsoft Partners in Nepal provide genuine Office LTSC licenses for businesses that need an offline, stable version of Microsoft Office. LTSC is ideal for air-gapped, government, or high-security environments. With a one-time purchase, no auto-updates, and a 5-year lifecycle, partners like Nest Nepal assist in activation, installation, and volume licensing."
      }
    },
    {
      "@type": "Question",
      "name": "Can I become a Microsoft Partner in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To become a Microsoft Partner in Nepal, you need to join the Microsoft Partner Network, complete the required certifications, and meet Microsoft’s technical and business performance criteria. While Nest Nepal doesn’t offer direct registration services, we can guide IT providers or tech startups on how to begin their partner journey with Microsoft."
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
