const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
   {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What does it mean to be a Google Cloud Partner in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Being a Google Cloud Partner means Nest Nepal is officially recognized by Google to provide expert support, cloud solutions, and consulting services for businesses using Google Cloud products in Nepal."
    }
  },{
    "@type": "Question",
    "name": "What services do Google Cloud Partners like Nest Nepal offer?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "We help with Google Cloud Platform (GCP) setup, cloud hosting, Workspace (formerly G Suite) deployment, cloud migration, server management, billing, and ongoing support tailored to your business."
    }
  },{
    "@type": "Question",
    "name": "Is Google Cloud available in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, businesses in Nepal can access all Google Cloud services, including GCP, Google Workspace, cloud storage, and more, through certified partners like Nest Nepal."
    }
  },{
    "@type": "Question",
    "name": "How can Google Cloud benefit my business in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Google Cloud offers scalable infrastructure, secure cloud storage, real-time collaboration tools, and advanced data analytics — all designed to improve efficiency and reduce IT costs."
    }
  },{
    "@type": "Question",
    "name": "How much does Google Cloud cost in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pricing depends on the services you use. Google Cloud offers flexible pay-as-you-go models. Nest Nepal also provides local billing support and pricing consultation based on your needs."
    }
  },{
    "@type": "Question",
    "name": "Can Nest Nepal help with Google Cloud migration?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "We specialize in smooth and secure migration from on-premise or other platforms to Google Cloud, including emails, files, and databases."
    }
  },{
    "@type": "Question",
    "name": "Is Google Workspace part of Google Cloud?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Google Workspace (formerly G Suite) is a core part of the Google Cloud suite, offering productivity tools like Gmail, Drive, Meet, Docs, and more for business collaboration."
    }
  },{
    "@type": "Question",
    "name": "Can I get local support for Google Cloud issues in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. As your local Google Cloud Partner, Nest Nepal provides dedicated support, consultation, and quick troubleshooting to ensure your business runs smoothly in the cloud."
    }
  },{
    "@type": "Question",
    "name": "Does Google Cloud offer hosting services for websites?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Google Cloud supports high-performance website hosting, including WordPress, with scalable and secure infrastructure. We also assist with setup and server management."
    }
  },{
    "@type": "Question",
    "name": "How do I get started with Google Cloud through Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Simply contact our team. We'll assess your business needs and guide you through the setup, subscription, migration, and optimization process, thus making your cloud journey effortless."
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
