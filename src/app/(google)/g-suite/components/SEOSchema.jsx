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
      "name": "Why should I pay for Google Workspace when Google offers a similar suite for free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A paid Google Workspace account gives your business a custom domain email, enhanced storage, advanced security, administration controls, unlimited group emails, 99.9% uptime, no ads, and 24/7 support. Free Google accounts do not include these premium features."
      }
    },
    {
      "@type": "Question",
      "name": "Is Google Workspace compatible with my current email client?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Google Workspace supports IMAP or POP protocols depending on your client. You can also use Google Workspace Sync for Microsoft Outlook for smooth integration."
      }
    },
    {
      "@type": "Question",
      "name": "How do I transfer my current free @gmail.com email to @mycompanyname.com?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After purchasing Google Workspace, you can migrate your emails from Microsoft Exchange, Lotus Notes, IMAP servers, or other Google accounts using the available migration tools."
      }
    },
    {
      "@type": "Question",
      "name": "Can I transfer my current Google Workspace account to Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, existing Google Workspace accounts can be transferred to Nest Nepal. However, any existing tenure with another provider will not be transferred."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden charges for Nest Nepal customers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No hidden charges. Nest Nepal only adds 13% VAT to the cost. There are no extra fees beyond that."
      }
    },
    {
      "@type": "Question",
      "name": "What does the G Suite productivity suite include?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google Workspace includes Gmail for Work, Google Calendar, Google Chats and Meet, Google Drive, Google Sheets, Google Docs, Google Sites, and more. It integrates with mobile devices and is fully managed and updated by Google for security and reliability."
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
