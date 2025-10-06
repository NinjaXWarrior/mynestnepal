// import dynamic from "next/dynamic";
import FAQ from "../reusables/FAQ";

// const FAQ = dynamic(() => import("../home/FAQS.jsx"), {
//   ssr: false,
// });

function FAQS() {
  const menuItem = [
    {
      question: "What is Web Hosting?",
      answer: `Web hosting is the service that stores your website's files and makes them accessible online. With Nest Nepal, your website gets reliable hosting on SSD-powered servers, optimized for performance and speed across Nepal.`,
    },
    {
      question: "What types of web hosting are available at Nest Nepal?",
      answer: `Nest Nepal offers shared hosting, reseller hosting, cloud hosting, and VPS hosting in Nepal—each tailored for startups, bloggers, businesses, and enterprises needing reliable and scalable solutions.`,
    },
    {
      question: "What is VPS Hosting?",
      answer: `VPS (Virtual Private Server) hosting gives you a dedicated slice of server resources, ideal for businesses in Nepal needing enhanced performance, security, and full control compared to shared hosting.`,
    },
    {
      question: "What is Cloud Hosting?",
      answer: `Cloud hosting runs your website across a network of virtual servers, providing faster load times, better uptime, and easy scalability—perfect for growing Nepali businesses and high-traffic websites.`,
    },
    {
      question: "What does 99.9% uptime mean?",
      answer: `A 99.9% uptime guarantee means your website will be accessible online nearly all year long, with minimal downtime. Nest Nepal ensures this reliability for users across Nepal and beyond.`,
    },
    {
      question: "Why should I choose Nest Nepal for web hosting in Nepal?",
      answer: `Nest Nepal offers fast, affordable, and optimized hosting services with SSD storage, 99.9% uptime, and plans suited for personal blogs, SMEs, and eCommerce businesses throughout Nepal.`,
    },
    {
      question:
        "Is cloud hosting better than traditional hosting for businesses in Nepal?",
      answer: `Yes. Cloud hosting provides greater flexibility, uptime, and performance, making it a smart choice for online stores, apps, and dynamic businesses in Nepal.`,
    },
    {
      question:
        "Can I host my Nepali business website with a .com.np domain on Nest Nepal?",
      answer: `Absolutely. Nest Nepal supports .com.np and other local domains, helping businesses in Nepal establish a strong, locally optimized online presence.`,
    },
    {
      question:
        "How fast is Nest Nepal’s web hosting for visitors inside Nepal?",
      answer: `Our servers are optimized for Nepal with caching, SSDs, and CDN support—delivering fast loading speeds and smooth browsing for both local and international users.`,
    },
    {
      question: "Can I migrate my existing website to Nest Nepal’s hosting?",
      answer: `Yes, Nest Nepal provides free migration with zero downtime, ensuring a smooth transition from your old hosting provider.`,
    },
    {
      question:
        "What factors should I consider when choosing a web hosting provider?",
      answer: `Look at uptime, speed, support, scalability, and price. Nest Nepal ticks all these boxes, offering performance-focused hosting built for Nepali businesses and creators.`,
    },
    {
      question:
        "Can I create a custom business email (e.g., info@yourbusiness.com)?",
      answer: `Yes. All Nest Nepal hosting plans include domain-based email addresses to help you look professional and stay organized.`,
    },
    {
      question:
        "Does Nest Nepal offer Google Workspace or Microsoft 365 setup?",
      answer: `Yes. Nest Nepal is a trusted partner in Nepal for Google Workspace and Microsoft 365, offering official licenses, account setup, and renewals.`,
    },
    {
      question:
        "What other software and cloud services does Nest Nepal provide?",
      answer: `We offer genuine subscriptions to tools like Adobe Creative Cloud, Zoho CRM, and Zoom, supporting business productivity and collaboration across Nepal.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
