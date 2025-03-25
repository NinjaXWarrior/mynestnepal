const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How does Nest Nepal help provide Zoom Services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal provides Zoom setup, integration, and support services, ensuring smooth, high-quality virtual meetings and webinars."
    }
  },{
    "@type": "Question",
    "name": "Why should I choose Nest Nepal's Zoom services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You should choose Nest Nepal as we offer hassle-free installation, custom zoom solutions tailored for your business, and 24/7 technical support. We also ensure safe and private meetings."
    }
  },{
    "@type": "Question",
    "name": "What types of Zoom services does Nest Nepal provide?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal provides the following services including Zoom meetings & webinars to host secure video meetings and conferences, Zoom cloud recording to store meeting recordings, Zoom API & integration to connect with CRM, LMS, and business tools as well as Zoom training & support."
    }
  },{
    "@type": "Question",
    "name": "Can Zoom be integrated with my existing business tools?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoom includes real-time screen sharing, interactive whiteboarding, breakout rooms, live chat, file sharing, and AI-powered productivity tools, as well as integration with third-party platforms like Google Workspace, Microsoft 365, Zoho, Slack, and many more."
    }
  },{
    "@type": "Question",
    "name": "How many participants can join a Zoom meeting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoom supports meetings for up to 1,000 participants, depending on your plan. The basic plan allows 100 participants, while Zoom Enterprise plans provide expanded meeting capacities and advanced features."
    }
  },{
    "@type": "Question",
    "name": "Can I record Zoom meetings and access them later?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoom offers cloud and local recording options, allowing you to save, share, and review meetings anytime. Automated transcription and AI-powered summaries are also available for quick meeting insights."
    }
  },{
    "@type": "Question",
    "name": "How much does it cost to use Zoom with Nest Nepal's services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoom offers various pricing plans, and Nest Nepal provides customized Zoom services based on your business needs. Contact us for a free consultation & pricing details."
    }
  },{
    "@type": "Question",
    "name": "How do I get started with Nest Nepal's Zoom services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Getting started is simple. Contact Nest Nepal for expert Zoom setup, integration, and support to enhance your virtual meetings and collaborations."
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
