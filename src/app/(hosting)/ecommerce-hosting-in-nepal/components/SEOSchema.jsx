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
                "name": "What is eCommerce hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "eCommerce hosting refers to specialized web hosting services tailored specifically for online businesses that operate eCommerce websites. It provides the necessary infrastructure and features to support the smooth functioning of an online store, including reliable server resources, robust security measures, and scalable solutions to accommodate high traffic and transaction volumes. eCommerce hosting typically includes features such as secure payment gateways, SSL certificates for data encryption, shopping cart functionality, inventory management tools, and integration with popular eCommerce platforms. It ensures that the online store remains accessible, secure, and capable of handling the demands of online transactions, enabling businesses to showcase and sell their products or services effectively in the digital marketplace."
                }
            },
            {
                "@type": "Question",
                "name": "What features Nest Nepal provide in an eCommerce hosting provider?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nest Nepal offers feature-rich eCommerce hosting plans designed to enhance your online business. With industry-standard cPanel as a control panel, you can effortlessly manage your emails, backups, and domains. Our hosting includes load balancers, free DDoS protection, and whitelabelled nameservers for seamless performance, even during peak traffic. Security is paramount, which is why we provide free DDoS protection and SSL certificates to safeguard customer data. Scalability is crucial for growing businesses, and our plans offer scalable resources and priority support. With a 100% uptime guarantee, your website will always be accessible. We prioritize user-friendly features, such as dedicated LVE RAM, unmetered bandwidth, NVMe SSD storage, Softaculous Installer, and free website migration services. Nest Nepal ensures a smooth transition from your current host to our platform. Our expert team handles the migration process, minimizing downtime and disruptions. With our feature-rich eCommerce hosting plans, you can establish and expand your online business with confidence, supported by reliable performance, security measures, scalability, and user-friendly management tools."
                }
            },
{
                "@type": "Question",
                "name": "How much does eCommerce hosting cost?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At Nest Nepal, we offer affordable and competitive pricing for our eCommerce hosting plans. The cost of eCommerce hosting depends on the specific plan you choose, tailored to meet the needs of your online business. Our pricing starts at just रू. 1,099 per month for the Starter plan, which includes features like a free .COM domain, 2GB Dedicated LVE RAM, unmetered bandwidth, nvme SSD storage, and more. For businesses with larger requirements, our Extreme plan is available at रू. 2,099 per month, offering additional resources and features. We strive to provide cost-effective solutions without compromising on the quality and performance of your eCommerce hosting experience."
                }
            },
{
                "@type": "Question",
                "name": "Can I use my own domain name with eCommerce hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely! With Nest Nepal's eCommerce hosting, you can easily use your own domain name. Whether you already have a registered domain or wish to purchase one separately, our hosting plans allow you to seamlessly connect your chosen domain to your eCommerce website. We provide the necessary tools and instructions to configure your domain settings and ensure that your online store is accessible using your desired domain name. Enjoy the flexibility and branding opportunities by using your own domain with our eCommerce hosting services."
                }
            },
{
                "@type": "Question",
                "name": "How do I ensure the security of my eCommerce site and customer information?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ensuring the security of your eCommerce site and customer information is crucial to protect your business from cyberattacks and data breaches. Here are some measures you can take to improve your eCommerce site's security and safeguard customer information: 
 1. Use a secure platform: Choose a reliable and secure eCommerce platform that has built-in security features and is regularly updated to address vulnerabilities. 
 2. Use SSL encryption: Implement SSL (Secure Sockets Layer) encryption to secure customer data and prevent hackers from intercepting sensitive information during transactions. An SSL certificate also helps build trust with customers. 
 3. Use strong passwords: Enforce password complexity rules for both customers and employees, and encourage regular password changes. 
 4. Implement two-factor authentication: Use two-factor authentication for your admin accounts to add an extra layer of security and prevent unauthorized access. 
 5. Regularly update your software: Keep your eCommerce platform and all other software up to date with the latest security patches and updates to address known vulnerabilities. Use a firewall: Implement a firewall to protect your eCommerce site from unauthorized access and prevent hackers from gaining access to sensitive data. Regularly backup your data: Regularly backup your eCommerce site and customer data to a secure location to prevent data loss in the event of a security breach. Monitor your site: Use security monitoring tools to detect and respond to security incidents and potential threats. Use a third-party payment processor: Use a trusted third-party payment processor to handle all transactions and reduce the risk of exposing customer data to hackers. Educate your employees: Train your employees on cybersecurity best practices, such as identifying phishing scams and avoiding malware attacks, to reduce the risk of insider threats. By implementing these measures, you can improve the security of your eCommerce site and customer information and reduce the risk of cyberattacks and data breaches."
                }
            },
{
                "@type": "Question",
                "name": "Can Nest Nepal assist with the migration of existing eCommerce websites to their hosting platform, including all data and configurations?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At Nest Nepal, we understand that migrating an existing eCommerce website to a new hosting platform can be a daunting task. That's why we offer comprehensive migration assistance to ensure a smooth transition. Our expert team will handle the entire process, including transferring your website's data, configurations, and settings to our hosting environment. We will work closely with you to minimize downtime and ensure that your eCommerce site remains fully functional throughout the migration. Our goal is to make the process seamless and hassle-free for you, so you can focus on running your business. Trust us to handle the technical aspects while you reap the benefits of our reliable and high-performance eCommerce hosting platform."
                }
            },
{
                "@type": "Question",
                "name": "Can I customize the nameservers for my eCommerce website at Nest Nepal?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely! When you host your eCommerce website with Nest Nepal, you have the freedom to customize the nameservers. This flexibility allows you to align your domain configuration according to your specific needs, ensuring seamless integration and control over your online store's web presence."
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
