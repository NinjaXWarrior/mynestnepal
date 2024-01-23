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
                "name": "What is VPS Hosting in Nepal?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "VPS hosting in Nepal provides virtual servers with dedicated resources, offering better performance and control than shared hosting. It allows users to customize their hosting environment, ensuring isolation, security, and scalability for websites or applications. This option is cost-effective, striking a balance between affordability and enhanced features."
                }
            },
            {
                "@type": "Question",
                "name": "Is Nest Nepal reliable for VPS Hosting in Nepal ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Right alongside awesome support and blazing fast server speeds is the need to have a web hosting provider that you can depend on. Depend on Nest Nepal Web Hosting! We’re the best VPS hosting provider in Nepal! We understand that there’s nothing more frustrating than server downtime."
                }
            },
	{
                "@type": "Question",
                "name": "What is the difference between Shared vs VPS Hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Users of Shared hosting all share the resources on the server their websites are on. There is no guarantee of RAM or CPU with Shared hosting. Shared hosting also does not provide full root access to the server, as opposed to a VPS hosting package where users are given full root access to perform commands and make configuration changes to their hosting environment."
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
