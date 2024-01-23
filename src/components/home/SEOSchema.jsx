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
                "name": "What is Web Hosting??",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Web hosting is a service that allows individuals and businesses to make their websites accessible on the internet. At Nest Nepal, as a leading web hosting provider in Nepal, we specialize in providing reliable and secure web hosting solutions tailored to meet the unique needs of our customers. Our services include cloud hosting in Nepal, ensuring high performance and scalability, allowing businesses to seamlessly handle increased web traffic. With our expertise and commitment to delivering top-notch hosting services, we empower businesses in Nepal to establish a strong online presence and reach their target audience effectively. However, here at Nest Nepal, business owners are provided with more than just web hosting services! For example, we employ our own in-house technicians to make sure your websites are up and running 24/7. We also help website owners who are in need of troubleshooting their websites if any problem arises. We are a professional web hosting service provider ensuring that you have a hassle-free experience, so that you can efficiently focus your time and effort on your business and we take care of your website."
                }
            },
{
                "@type": "Question",
                "name": "Which is the best hosting company in Nepal?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nest Nepal is the best hosting company in Nepal. At Nest Nepal, as a leading web hosting company in Nepal, we specialize in providing reliable and secure web hosting solutions tailored to meet the unique needs of our customers. Our services include cloud hosting in Nepal, ensuring high performance and scalability, allowing businesses to seamlessly handle increased web traffic. With our expertise and commitment to delivering top-notch hosting services, we empower businesses in Nepal to establish a strong online presence and reach their target audience effectively. However, here at Nest Nepal, business owners are provided with more than just web hosting services! For example, we employ our own in-house technicians to make sure your websites are up and running 24/7. We also help website owners who are in need of troubleshooting their websites if any problem arises. We are a professional web hosting service provider ensuring that you have a hassle-free experience, so that you can efficiently focus your time and effort on your business and we take care of your website."
                }
},
{
                "@type": "Question",
                "name": "Which is the best hosting provider in Nepal?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nest Nepal is the best hosting provider in Nepal. At Nest Nepal, as a leading web hosting provider in Nepal, we specialize in providing reliable and secure web hosting solutions tailored to meet the unique needs of our customers. Our services include cloud hosting in Nepal, ensuring high performance and scalability, allowing businesses to seamlessly handle increased web traffic. With our expertise and commitment to delivering top-notch hosting services, we empower businesses in Nepal to establish a strong online presence and reach their target audience effectively."
                }
            },

            {
                "@type": "Question",
                "name": "What types of web hosting are available at Nest Nepal?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At Nest Nepal, There are different types of web hosting services available, including shared web hosting, Virtual Private Server Hosting aka, VPS Hosting, dedicated hosting, cloud web hosting, Ecommerce Hosting, Managed WordPress Hosting, & Reseller Hosting. Each type of hosting are different in terms of resources assigned, specialty, control, configuration & scalability."
                }
            },
{
                "@type": "Question",
                "name": "What is VPS Hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "VPS Hosting is the type of web hosting which combines the power of Shared Hosting & Dedicated Hosting. It is even called as Virtual Private Server Hosting & It offers greater control, scalability, and performance compared to shared hosting. Users have root access and can install custom software and configure server settings."
                }
            },
{
                "@type": "Question",
                "name": "What is a dedicated hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Dedicated hosting provides an entire physical server or a bare metal dedicated to a single user or organization. It offers maximum control, customization, and performance over the server. Dedicated hosting is ideal for large websites with high traffic volumes and resource-intensive applications."
                }
            },
{
                "@type": "Question",
                "name": "What is Cloud Hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At Nest Nepal, as a trusted web hosting provider in Nepal, we offer cutting-edge cloud hosting solutions designed to elevate your online presence. Our cloud hosting services in Nepal provide the flexibility, scalability, and reliability needed to meet the demands of your growing business. With our state-of-the-art cloud infrastructure and advanced technologies, we ensure optimal performance, enhanced security, and seamless scalability for your website. Experience the power of cloud hosting in Nepal with Nest Nepal and enjoy the benefits of high-speed connectivity, data redundancy, and 24/7 support to fuel your digital success."
                }
            },
{
                "@type": "Question",
                "name": "What factors should I consider when choosing a web hosting provider?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "When selecting a web hosting provider, Nest Nepal recommends considering the following factors: Reliability and Uptime: Look for a provider that offers a high uptime guarantee, ensuring that your website remains accessible to visitors consistently.
Performance and Speed: Opt for a hosting provider that utilizes advanced technologies and infrastructure, such as cloud hosting, to deliver fast loading times and smooth website performance. Scalability: Consider your future growth and choose a hosting provider that allows easy scalability, accommodating increasing web traffic and resource demands. Security: Ensure that the hosting provider employs robust security measures, such as firewalls, malware scanning, and SSL certificates, to protect your website and sensitive data. Customer Support: Look for a hosting provider that offers 24/7 customer support, enabling you to quickly resolve any technical issues or concerns. Pricing and Packages: Evaluate the hosting plans and pricing structures offered by different providers, ensuring they align with your budget and provide the necessary features and resources. Reputation and Reviews: Research the hosting provider's reputation by reading customer reviews and testimonials to gauge their reliability, customer satisfaction, and overall performance. By considering these factors, you can make an informed decision when selecting a web hosting provider that best suits your needs and supports your online presence effectively."
                }
            },
{
                "@type": "Question",
                "name": "What is uptime?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Uptime refers to the percentage of time that our web hosting services at Nest Nepal remain operational and accessible to our valued clients. We prioritize uptime reliability, ensuring that your website stays online and available to visitors as much as possible. By guaranteeing a high uptime percentage, we strive to minimize any potential disruptions or downtime that could impact your online presence and business operations. At Nest Nepal, we understand the importance of a reliable hosting service, and our commitment to delivering exceptional uptime ensures that your website can thrive and serve your audience effectively."
                }
            },
{
                "@type": "Question",
                "name": "What is bandwidth?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Bandwidth refers to the amount of data that can be transferred between a website and its users within a given period, typically measured in gigabytes (GB) or terabytes (TB) per month. It represents the capacity of your hosting plan to handle incoming and outgoing data traffic on your website. At Nest Nepal, we provide generous bandwidth allocations as part of our web hosting packages. This ensures that your website can accommodate varying levels of visitor traffic and data transfer requirements. Having sufficient bandwidth is crucial for a seamless user experience, as it enables your website to load quickly and handle simultaneous user requests without slowdowns or interruptions. Our goal is to offer ample bandwidth resources to support the needs of your website and ensure optimal performance. Whether you have a small personal blog or a high-traffic e-commerce site, our hosting plans at Nest Nepal are designed to provide you with the necessary bandwidth allocation to handle your website's data transfer needs effectively."
                }
            },
{
                "@type": "Question",
                "name": "What is the Least Expensive type of web hosting?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you need a cheap web hosting plan to get started with your online endeavor, then you may want to consider a shared hosting plan. Plans that have contracts for more than a year are usually cheaper on a monthly basis. If you are in need of a quick start in the hosting industry then you should purchase a cheap shared web hosting plan that allows monthly or yearly payments. Using shared hosting has its advantages and disadvantages, however, it is always the most affordable solution, regardless of the situation."
                }
            },
{
                "@type": "Question",
                "name": "What does 99.9% Uptime mean?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Uptime is a term used to describe the amount of time that a web server is fully functional and online. When a server crashes or goes offline, all of the websites hosted on it are also rendered useless until the problem is repaired. Thus, server uptime is a direct indicator of the reliability and consistency of a web hosting provider. If a hosting provider boasts 99.9% uptime, you can rest assured that there will be little to no down time for your websites."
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
