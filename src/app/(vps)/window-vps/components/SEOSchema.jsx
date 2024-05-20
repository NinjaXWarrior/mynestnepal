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
                "name": "What is Nepal Based VPS Hosting ? Is the VPS Present Physically in Nepal ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nepal Based VPS Hosting is one of our Most Selling VPS Hosting Plans where We have your Virtual Private Server directly provided From Our own Nepal based Datacenters & Architecture. Yes, The VPS is Physically present in Nepal at Kathmandu. This ensures that you have the highest speed possible and minimal latency for your Online Applications."
                }
            },
            {
                "@type": "Question",
                "name": "Do I get the Root Access for the VPS ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, We do Provide Root access for the Nepal based VPS, You’re free to Provision the Web App of your choice without any Permission Limitations. That’s What Nepal Based VPS Hosting is meant for."
                }
            },
	{
                "@type": "Question",
                "name": "How much is an Average Latency if Pinged ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The Average Latency is Around 5-10ms if pinged even at peak hours."
                }
            },
	{
                "@type": "Question",
                "name": "Can you Provide us any Example of Site Hosted at Nepal Based VPS?",
                "acceptedAnswer": {
                    "@type": "Answer",
                  "text": "Yes, Our main Website “nestnepal.com” and our client portal “myaccount.nestnepal.com” are hosted on Nepal Based VPS. This is done to ensure transparency among our clients, That’s how it works at Nest Nepal."
                }
            },
	{
                "@type": "Question",
                "name": "Do you provide Control Panel along with the VPS ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We do provide Control Panel with the VPS and a facility of installing it too."
                }
            },
	{
                "@type": "Question",
                "name": "Can I Put cPanel on it and Resell it to Other Clients ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We at Nest Nepal are transparent about any restrictions we have. Thus, we have no restriction regarding usage and consumption."
                }
            },
	{
                "@type": "Question",
                "name": "Can I add storage immediately if my website traffic exceeds the storage limit?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, For a very minimal amount, you can add additional storage of your requirements."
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
