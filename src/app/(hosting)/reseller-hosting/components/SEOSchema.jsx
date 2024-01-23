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
                "name": "What is Reseller Hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Reseller hosting is a web hosting service that empowers individuals or businesses to start their own web hosting company. It allows you to purchase hosting resources, such as disk space, bandwidth, and server resources, from a hosting provider and then sell them to your own clients. As a reseller, you can create and manage multiple hosting accounts under your own brand or company name. With reseller hosting, you have the flexibility to customize your hosting packages and set your own prices. You can offer a range of hosting services, including shared hosting, VPS hosting, or dedicated server hosting, depending on your clients' requirements. Being a reseller doesn't require extensive technical knowledge or server management skills. The hosting provider handles the server maintenance, security, and infrastructure management, allowing you to focus on managing your client relationships and providing customer support. Reseller hosting is an excellent opportunity for web designers, developers, or entrepreneurs who want to expand their services and generate additional revenue. It provides a scalable and cost-effective solution to enter the web hosting industry without the need for significant upfront investments."
                }
            },
            {
                "@type": "Question",
                "name": "Can I brand the hosting services under my own name?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, with Nest Nepal's reseller hosting, you have the ability to brand the hosting services under your own name. Reseller hosting allows you to purchase hosting resources from a provider and then resell them to your own clients. This means you can create customized hosting packages, set your own prices, and offer the services under your own brand. Nest Nepal offers white-label solutions, which means that your clients will see your branding and not the original provider's branding. You can customize the control panel, use your own logo and domain name, and create a seamless experience for your clients. Branding the hosting services under your own name allows you to establish your own hosting business, build brand recognition, and provide a personalized experience to your clients."
                }
            },
{
                "@type": "Question",
                "name": "What level of website performance can my clients expect with reseller hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "With our reseller hosting services, your client's site will experience exceptional speed and performance. We have optimized our infrastructure and implemented advanced caching technologies to ensure lightning-fast website loading speeds. This means that your client's site will load quickly, captivating visitors and keeping them engaged. Our robust hosting solution is designed to handle high traffic volumes effortlessly, ensuring a seamless browsing experience even during peak periods. Don't compromise on website speed and lose potential customers. Choose our reseller hosting services and provide your clients with a blazing-fast website that leaves a lasting impression."
                }
            },
{
                "@type": "Question",
                "name": "My Site Shows HTTP, How can I solve it ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If your site shows HTTP instead of HTTPS, it means that your website is not using a secure connection to transmit data. To solve this, you need to enable SSL/TLS encryption on your website. SSL (Secure Sockets Layer) or its successor TLS (Transport Layer Security) ensures that data transmitted between a user's browser and the website is encrypted and secure. To enable HTTPS, you'll need to obtain an SSL certificate from a trusted certificate authority (CA) and install it on your web server. This certificate will validate your website's identity and enable secure connections. Additionally, you may need to configure your web server or content management system to redirect HTTP traffic to HTTPS. By implementing HTTPS, you enhance the security of your website, protect user data, and build trust with your visitors."
                }
            },
{
                "@type": "Question",
                "name": "If you initially selected an annual billing cycle but now wish to switch to a different billing cycle, what steps should you take?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you initially selected an annual billing cycle but now wish to switch to a different billing cycle, the best course of action is to contact our customer support and create a ticket. Reach out to us via our designated support channels on website, email, live chat, or phone. Explain your situation and request the change of billing cycle. We will guide you through the necessary steps and assist you in making the switch."
                }
            },
{
                "@type": "Question",
                "name": "Are there any hidden charges for Nest Nepal Customers?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Since We are a VAT registered company, We only charge 13% VAT as an extra amount. Beside these, There are no Hidden or Extra Costs. That’s why we’re called as Best Web Hosting Company in Nepal."
                }
            },
{
                "@type": "Question",
                "name": "What type of Control Panel do you offer ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We provide the best highly advanced with unlimited features integrated cPanel control panel included in every plans for free."
                }
            },
{
                "@type": "Question",
                "name": "What is Entry Process (EP) ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The Entry Process (EP) refers to the maximum number of simultaneous connections or processes that can be served by a hosting account at any given time. Each time a visitor accesses your website, it consumes an entry process. This includes actions such as loading pages, running scripts, or accessing files. Think of the entry process as a ticket to enter your website. If the number of entry processes exceeds the limit set by your hosting plan, additional visitors may experience delays or be denied access until existing processes are completed. It's important to choose a hosting plan with an entry process allocation that matches your website's expected traffic and resource needs."
                }
            },
{
                "@type": "Question",
                "name": "What is Physical & Virtual RAM ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Physical RAM, also known as Random Access Memory, is the actual hardware component inside your computer that stores and provides quick access to data. It plays a crucial role in determining your system's speed and performance by enabling fast data retrieval for running applications. On the other hand, Virtual RAM, also referred to as swap space or page file, is a portion of your computer's hard drive that is allocated to act as supplementary memory when your physical RAM is fully utilized. It provides additional memory capacity to prevent performance slowdowns and allows your system to handle more demanding tasks efficiently. Together, Physical and Virtual RAM work in tandem to optimize your computer's memory management, ensuring a smooth and responsive computing experience."
                }
            },
{
                "@type": "Question",
                "name": "Do you provide daily backups for Reseller Hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely! We offer daily backups as part of our Reseller Hosting services. We recognize the significance of safeguarding your data, and our robust backup system ensures that your website is protected. Each day, we automatically create backups of your website files, databases, and emails, guaranteeing that you have a recent and reliable restore point in case of emergencies or data loss. With our daily backup feature, you can rest assured knowing that your valuable information is backed up regularly, allowing you to quickly and effortlessly restore your website to a previous state whenever necessary. Your data's security is our top priority."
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
