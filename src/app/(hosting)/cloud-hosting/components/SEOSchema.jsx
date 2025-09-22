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
        "text": "Instead of putting your website on just one server, cloud hosting spreads it across several. If one server has problems, the others immediately take over. It's more dependable and won’t buckle under pressure when lots of people visit at once."
      }
    },
    {
      "@type": "Question",
      "name": "Why is Cloud Hosting preferred compared to other alternative hostings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cloud hosting provides a strong, safe, and affordable option for companies of all sizes. Customers can scale resources up or down effortlessly to handle traffic spikes without downtime. It uses multiple servers for high uptime, follows a pay-as-you-go model, and includes advanced encryption with intrusion detection."
      }
    },
    {
      "@type": "Question",
      "name": "What is the architecture of Nest Nepal’s cloud hosting services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s cloud hosting architecture consists of several layers: Physical Layer (physical and virtual resources), Platform Layer (for building, testing, and deploying apps), Application Layer (deployed web & mobile apps), Data Layer (storage solutions), and Security Layer (advanced data protection). This layered structure ensures scalability, security, and efficiency."
      }
    },
    {
      "@type": "Question",
      "name": "What are the major differences between Cloud and Shared Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shared hosting runs multiple websites on a single server, which reduces scalability and performance. Cloud hosting allocates resources dynamically through multiple servers, ensuring better scalability, flexibility, and uptime. Cloud hosting avoids resource competition, allows easy upgrades, and is not dependent on a single server."
      }
    },
    {
      "@type": "Question",
      "name": "How secure is cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s cloud hosting includes strong security measures such as data encryption, intrusion detection, automated backups, and regular security audits. Data center access controls and surveillance add extra protection. Users are also encouraged to follow best practices like updating software and using strong passwords."
      }
    },
    {
      "@type": "Question",
      "name": "How does your cloud hosting handle traffic spikes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s cloud hosting instantly scales resources like CPU, RAM, and bandwidth to handle sudden traffic surges. Traffic is distributed across multiple servers to prevent crashes or slowdowns, ensuring fast loading times and zero downtime, even during peak periods."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host multiple websites on your cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal’s cloud hosting supports multiple websites depending on the plan. Cloud Thikka hosts 1 website, Cloud Ramro supports up to 5 websites, and Cloud Babaal allows unlimited websites."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a limit on the number of email accounts I can create with cloud hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s cloud hosting lets you create multiple email accounts depending on your plan. Cloud Thikka includes up to 10 accounts, Cloud Ramro supports up to 50 accounts, and Cloud Babaal offers unlimited email accounts."
      }
    },
    {
      "@type": "Question",
      "name": "Are there deployment options available for Python, Node.js, and Ruby applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal’s cloud hosting supports Python, Node.js, and Ruby across all plans (Cloud Thikka, Cloud Ramro, Cloud Babaal). You can deploy and run Python web apps, Node.js servers, and Ruby on Rails projects seamlessly."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal provide website migration services for customers switching from another hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal provides website migration services for static sites, WordPress, and e-commerce platforms. We transfer files, databases, domain settings, and email configurations securely, with minimal disruption. Migration details may vary by hosting plan, so please contact support for more information."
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
