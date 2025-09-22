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
        "text": "Windows VPS hosting runs on Microsoft's operating system for virtual servers. It gives users their own isolated space instead of sharing resources like traditional hosting plans. With dedicated processing power and memory allocation, users get more control over configurations compared to basic shared setups. It sits between shared hosting and full dedicated servers price-wise and allows installation of custom software or security tweaks."
      }
    },
    {
      "@type": "Question",
      "name": "How does Nest Nepal ensure the security of Windows VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal ensures Windows VPS security with advanced firewall systems, automatic updates to patch vulnerabilities, continuous malware scans, and 24/7 DDoS protection. The entire setup is designed to keep your virtual servers locked down and secure."
      }
    },
    {
      "@type": "Question",
      "name": "Can I upgrade my Windows VPS plan later?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can upgrade your Windows VPS plan anytime as your needs grow. Whether it's handling more traffic or running resource-heavy applications, you can scale up RAM, CPU, or storage without downtime, keeping your apps running smoothly."
      }
    },
    {
      "@type": "Question",
      "name": "How do I manage my Windows VPS Hosting account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can manage your Windows VPS through Nest Nepal’s control panel. It provides real-time performance monitoring, easy resource scaling, and app installation without needing complex command line knowledge. The system is built for simplicity while giving full control over server tasks."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of using Windows VPS Hosting over shared hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Windows VPS hosting offers dedicated resources instead of sharing with multiple users. This means faster performance, stronger security, and more freedom to customize the server. It's like moving from a shared apartment to having your own private space."
      }
    },
    {
      "@type": "Question",
      "name": "Can I install custom software on my Windows VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, with full admin rights you can install nearly any Windows-compatible software on your VPS. Whether it’s custom databases, development tools, or specialized applications, you have complete freedom to configure your environment."
      }
    },
    {
      "@type": "Question",
      "name": "What versions of Windows Server are supported by Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal supports multiple Windows Server versions, including 2016, 2019, and the latest 2022 edition. You can select the version that best matches your application and infrastructure requirements."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host multiple websites on a single Windows VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can host multiple websites on one Windows VPS as long as your plan has sufficient CPU, RAM, and storage resources. With proper monitoring and management, traffic spikes can be handled effectively."
      }
    },
    {
      "@type": "Question",
      "name": "How does Nest Nepal handle backups for Windows VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal provides automated regular backups for Windows VPS Hosting. This ensures that your data stays safe and can be restored quickly in case of accidental deletion, software errors, or system issues."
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
