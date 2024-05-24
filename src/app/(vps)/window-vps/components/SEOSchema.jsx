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
            "name": "What is Windows VPS Hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Windows VPS Hosting is a type of web hosting where a virtual private server runs on a Windows operating system, offering dedicated resources and greater control compared to shared hosting."
            }
          },
          {
            "@type": "Question",
            "name": "How does Nest Nepal ensure the security of Windows VPS Hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal ensures security through advanced firewalls, regular security updates, malware scanning, and DDoS protection to safeguard your VPS environment."
            }
          },
          {
            "@type": "Question",
            "name": "Can I upgrade my Windows VPS plan later?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can easily upgrade your Windows VPS plan at any time to accommodate increased resource needs or traffic growth."
            }
          },
          {
            "@type": "Question",
            "name": "How do I manage my Windows VPS Hosting account?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can manage your Windows VPS Hosting account through our user-friendly control panel, which allows you to monitor performance, manage resources, and install applications."
            }
          },
       {
            "@type": "Question",
            "name": "What are the benefits of using Windows VPS Hosting over shared hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Windows VPS Hosting provides dedicated resources, improved performance, enhanced security, and greater customization options compared to shared hosting."
            }
          },
       {
            "@type": "Question",
            "name": "Can I install custom software on my Windows VPS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you have full administrative access to install and configure any software that is compatible with your Windows VPS."
            }
          },
       {
            "@type": "Question",
            "name": "What versions of Windows Server are supported by Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal supports various versions of Windows Server, including Windows Server 2016, 2019, and the latest 2022 edition."
            }
          },
       {
            "@type": "Question",
            "name": "Can I host multiple websites on a single Windows VPS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can host multiple websites on a single Windows VPS, depending on the resources and capacity of your chosen plan."
            }
          },
      {
            "@type": "Question",
            "name": "How does Nest Nepal handle backups for Windows VPS Hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal provides regular automated backups to ensure your data is safe and can be restored quickly in case of any issues."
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
