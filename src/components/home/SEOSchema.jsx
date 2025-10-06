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
      "name": "What is Web Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Web hosting is the service that stores your website's files and makes them accessible online. With Nest Nepal, your website gets reliable hosting on SSD-powered servers, optimized for performance and speed across Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "What types of web hosting are available at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers shared hosting, reseller hosting, cloud hosting, and VPS hosting in Nepal—each tailored for startups, bloggers, businesses, and enterprises needing reliable and scalable solutions."
      }
    },
    {
      "@type": "Question",
      "name": "What is VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "VPS (Virtual Private Server) hosting gives you a dedicated slice of server resources, ideal for businesses in Nepal needing enhanced performance, security, and full control compared to shared hosting."
      }
    },
    {
      "@type": "Question",
      "name": "What is Cloud Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cloud hosting runs your website across a network of virtual servers, providing faster load times, better uptime, and easy scalability—perfect for growing Nepali businesses and high-traffic websites."
      }
    },
    {
      "@type": "Question",
      "name": "What does 99.9% uptime mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A 99.9% uptime guarantee means your website will be accessible online nearly all year long, with minimal downtime. Nest Nepal ensures this reliability for users across Nepal and beyond."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose Nest Nepal for web hosting in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers fast, affordable, and optimized hosting services with SSD storage, 99.9% uptime, and plans suited for personal blogs, SMEs, and eCommerce businesses throughout Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Is cloud hosting better than traditional hosting for businesses in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Cloud hosting provides greater flexibility, uptime, and performance, making it a smart choice for online stores, apps, and dynamic businesses in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host my Nepali business website with a .com.np domain on Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Nest Nepal supports .com.np and other local domains, helping businesses in Nepal establish a strong, locally optimized online presence."
      }
    },
    {
      "@type": "Question",
      "name": "How fast is Nest Nepal’s web hosting for visitors inside Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our servers are optimized for Nepal with caching, SSDs, and CDN support—delivering fast loading speeds and smooth browsing for both local and international users."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing website to Nest Nepal’s hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal provides free migration with zero downtime, ensuring a smooth transition from your old hosting provider."
      }
    },
    {
      "@type": "Question",
      "name": "What factors should I consider when choosing a web hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Look at uptime, speed, support, scalability, and price. Nest Nepal ticks all these boxes, offering performance-focused hosting built for Nepali businesses and creators."
      }
    },
    {
      "@type": "Question",
      "name": "Can I create a custom business email (e.g., info@yourbusiness.com)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All Nest Nepal hosting plans include domain-based email addresses to help you look professional and stay organized."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal offer Google Workspace or Microsoft 365 setup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal is a trusted partner in Nepal for Google Workspace and Microsoft 365, offering official licenses, account setup, and renewals."
      }
    },
    {
      "@type": "Question",
      "name": "What other software and cloud services does Nest Nepal provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer genuine subscriptions to tools like Adobe Creative Cloud, Zoho CRM, and Zoom, supporting business productivity and collaboration across Nepal."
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
