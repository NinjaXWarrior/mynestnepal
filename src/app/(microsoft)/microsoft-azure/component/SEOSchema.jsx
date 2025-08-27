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
      "name": "How to use Microsoft Azure in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Microsoft Azure in Nepal can be used to host websites, run applications, manage data, and integrate AI-powered solutions. Businesses can start by setting up Azure Virtual Machines, SQL Databases, and cloud storage. With Nest Nepal as your local partner, you also get VAT billing and localized support, making Azure adoption easier and more accessible."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of Azure for Nepali businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The benefits of Microsoft Azure for Nepali businesses include scalable cloud infrastructure, advanced cybersecurity, cost savings through pay-as-you-go pricing, and access to AI and analytics tools. This helps startups, SMEs, and enterprises in Nepal improve efficiency, reduce IT costs, and stay competitive in the digital market."
      }
    },
    {
      "@type": "Question",
      "name": "How does Azure compare to AWS and GCP in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Nepal, Azure is widely chosen by SMEs, enterprises, and government agencies because it integrates seamlessly with Microsoft tools like Office 365 and Power BI, while offering local billing through Nest Nepal. AWS is strong for developers who need specialized tools, but lacks local billing, and Google Cloud (GCP) is more common in education and AI research, but has fewer local support partners."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Azure cloud hosting for Nepali websites?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Azure cloud hosting for Nepali websites is available through Nest Nepal. It’s ideal for e-commerce, business portals, and corporate sites, offering high availability, redundancy, and disaster recovery. Plus, you get fast performance and local support, ensuring your site runs smoothly without downtime."
      }
    },
    {
      "@type": "Question",
      "name": "How does Azure support digital transformation in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Microsoft Azure plays a big role in digital transformation in Nepal by providing businesses with AI-driven insights, hybrid cloud flexibility, automation tools, and advanced data analytics. This allows Nepali companies to modernize operations, enhance customer experiences, and innovate faster while keeping costs under control."
      }
    },
    {
      "@type": "Question",
      "name": "What Azure training and certification options are available in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Azure training and certification in Nepal is available through global online courses and local IT institutes. Popular certifications include Azure Fundamentals, Administrator, Developer, and Solutions Architect, which are in high demand for cloud professionals in Nepal. Businesses can also upskill their teams with Nest Nepal’s training guidance."
      }
    },
    {
      "@type": "Question",
      "name": "Are there affordable Azure services in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, affordable Azure services in Nepal are available through flexible pricing models. Azure’s pay-as-you-go and reserved instance discounts help reduce IT costs. With Nest Nepal, you also benefit from local billing in NPR, VAT compliance, and tailored packages designed for startups and SMEs."
      }
    },
    {
      "@type": "Question",
      "name": "How does Azure support startups in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Azure cloud solutions for startups in Nepal provide low-cost scalability, allowing businesses to grow without heavy upfront investment. Startups can access cloud storage, app hosting, AI tools, and DevOps pipelines at affordable rates, making it easier to build and launch digital products quickly."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal provide Azure migration services in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal offers Azure migration services in Nepal, helping businesses move their applications, databases, and workloads to the cloud securely. The migration process includes assessment, planning, implementation, and post-migration support, ensuring a smooth and cost-effective transition to Azure."
      }
    },
    {
      "@type": "Question",
      "name": "Are Microsoft Azure cloud services secure in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, secure Azure cloud services in Nepal are backed by Microsoft’s global compliance standards, including data encryption, threat detection, and multi-layered security. Nepali businesses benefit from enterprise-grade protection, and with Nest Nepal’s local support, they can maintain compliance and safeguard sensitive customer data."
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
