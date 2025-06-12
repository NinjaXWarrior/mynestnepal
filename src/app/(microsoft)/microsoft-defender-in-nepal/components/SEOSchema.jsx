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
      "name": "Is Microsoft Defender available as a standalone product?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Microsoft Defender is available as a standalone solution, especially for business use. At Nest Nepal, we offer Microsoft Defender for Endpoint, Business, Cloud, and more: licensed directly from Microsoft."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I buy Microsoft Defender from Nest Nepal instead of using the free version in Windows?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The free version offers basic protection. Our standalone Defender solutions include advanced features like EDR, threat analytics, ransomware protection, and cloud integration, ideal for businesses and serious users. Plus, you get local support and official licensing."
      }
    },
    {
      "@type": "Question",
      "name": "What’s the difference between Microsoft Defender for Endpoint and regular Microsoft Defender Antivirus?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Microsoft Defender for Endpoint includes enterprise-grade features like attack surface reduction, endpoint detection and response (EDR), and threat intelligence. The regular antivirus is limited to basic home use."
      }
    },
    {
      "@type": "Question",
      "name": "Is Microsoft Defender enough to protect my business from ransomware?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Microsoft Defender has built-in anti-ransomware capabilities, including controlled folder access, behavioral monitoring, and automatic remediation. It’s one of the top solutions for ransomware prevention and recovery."
      }
    },
    {
      "@type": "Question",
      "name": "What platforms does Microsoft Defender support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Microsoft Defender works on Windows, macOS, Android, iOS, and Linux (for certain business solutions). We can help with cross-platform deployment."
      }
    },
    {
      "@type": "Question",
      "name": "Can I try Microsoft Defender before buying?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! We offer free trial access to eligible business customers. Contact us for a consultation and trial license setup."
      }
    },
    {
      "@type": "Question",
      "name": "How is Microsoft Defender different from other antivirus software like Avast or Norton?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Microsoft Defender offers seamless integration with Windows, Azure, and Microsoft 365, along with enterprise-grade features like EDR, XDR, and automated response, all managed in a unified security console."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Microsoft Defender with a VPN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Defender works alongside most VPNs. However, it doesn’t include a built-in VPN. You can pair it with a trusted VPN service for full protection."
      }
    },
    {
      "@type": "Question",
      "name": "Can Microsoft Defender detect zero-day threats?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. With AI-powered detection, Defender can identify zero-day threats using behavioral analysis and machine learning."
      }
    },
    {
      "@type": "Question",
      "name": "What is Microsoft Defender for Business, and who should use it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Defender for Business is ideal for small to mid-sized companies needing enterprise-grade protection without a large IT team. It includes threat protection, EDR, and automated investigation tools."
      }
    },
    {
      "@type": "Question",
      "name": "How does Microsoft Defender for Endpoint help with compliance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Defender supports compliance frameworks like ISO, GDPR, and NIST by providing detailed audit logs, vulnerability management, and automated threat reports."
      }
    },
    {
      "@type": "Question",
      "name": "How do I renew or upgrade my Defender license through Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Just contact us directly. We handle renewals, upgrades, and plan changes for all Microsoft Defender products."
      }
    },
    {
      "@type": "Question",
      "name": "Is buying Defender from Nest Nepal secure and legal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. We are a certified Microsoft Partner, authorized to sell Defender solutions in Nepal. All licenses are genuine, secure, and directly supported by Microsoft."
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
