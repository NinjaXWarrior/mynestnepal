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
      "name": "What is Cloud Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cloud hosting distributes website resources across multiple servers, ensuring high uptime and scalability. Nest Nepal’s Cloud Hosting is built for fast, secure, and flexible performance in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Why is Cloud Hosting preferred compared to other alternative hostings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cloud hosting offers better scalability, higher uptime, and enhanced security compared to traditional hosting. It is ideal for Nepali businesses with dynamic traffic and performance needs."
      }
    },
    {
      "@type": "Question",
      "name": "What is the architecture of Nest Nepal’s cloud hosting services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal's cloud architecture includes a Physical Layer (hardware), Platform Layer (development tools), Application Layer (deployed apps), Data Layer (storage), and Security Layer (encryption & audits)."
      }
    },
    {
      "@type": "Question",
      "name": "What are the major differences between Cloud and Shared Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shared hosting shares resources on one server, while cloud hosting uses multiple servers for better performance, uptime, and scalability—especially beneficial for Nepali websites and online stores."
      }
    },
    {
      "@type": "Question",
      "name": "How secure is cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal's cloud hosting includes data encryption, intrusion detection, and access control. We also offer regular security audits and automatic backups for added protection."
      }
    },
    {
      "@type": "Question",
      "name": "How does your cloud hosting handle traffic spikes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our cloud hosting auto-scales resources such as CPU and bandwidth to manage sudden traffic surges, ensuring zero downtime and consistent performance across Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host multiple websites on your cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, depending on your plan. Cloud Thikka supports one website, Cloud Ramro supports five, and Cloud Babaal supports unlimited websites on a single hosting account."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a limit on the number of email accounts I can create with cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal allows 10 emails on Cloud Thikka, 50 on Cloud Ramro, and unlimited accounts on Cloud Babaal hosting plans."
      }
    },
    {
      "@type": "Question",
      "name": "Are there deployment options available for Python, Node.js, and Ruby applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal’s cloud hosting supports deployment of Python, Node.js, and Ruby apps across all hosting plans."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal provide website migration services for customers switching from another hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer secure and free website migration with zero downtime for WordPress, static, and eCommerce websites."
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
