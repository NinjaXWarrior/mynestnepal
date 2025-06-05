const menuItem = [
  {
    question:
      "What is WordPress hosting, and how is it different from regular hosting?",
    answer: `WordPress hosting is specifically optimized to run WordPress sites smoothly. Unlike regular hosting, it comes with pre-configured WordPress environments, faster performance, enhanced security, and automatic updates, making it ideal for bloggers, businesses, and developers using WordPress.`,
  },
  {
    question: "Why should you choose Nest Nepal for WordPress Hosting?",
    answer: `Nest Nepal offers local support, blazing-fast SSD servers, free SSL, one-click WordPress installation, automatic backups, and plans tailored for both startups and large-scale sites. We’re trusted by bloggers and businesses across Nepal for reliable WordPress hosting.
`,
  },
  {
    question: "Why do I need WordPress hosting?",
    answer: `If you’re building your website with WordPress, a dedicated WordPress hosting plan ensures better speed, stability, and ease of use. It reduces manual setup, improves website loading times, and offers better WordPress-specific security.`,
  },
  {
    question: "What are the benefits of using WordPress hosting?",
    answer: `Benefits include faster page speeds, better security, automated backups, and simple WordPress management. With Nest Nepal, you also get local support and resource scalability tailored for websites in Nepal.`,
  },
  {
    question:
      "Is WordPress hosting suitable for large websites with high traffic?",
    answer: `Yes. WordPress hosting, especially cloud or VPS-based, is highly suitable for large or high-traffic websites. Nest Nepal offers plans that can scale resources to handle spikes in traffic without downtime.`,
  },
  {
    question: "Can I use WordPress hosting for an e-commerce website?",
    answer: `Absolutely. WordPress hosting from Nest Nepal supports WooCommerce and other eCommerce plugins, with optimized performance, SSL security, and uptime, making it ideal for launching and managing an online store in Nepal.`,
  },
  {
    question: "How much does WordPress Hosting cost in Nepal at Nest Nepal?",
    answer: `Our pricing is affordable and designed for every level, whether you’re starting a blog or running a business. Plans start at budget-friendly rates with flexible upgrades based on traffic and resource needs.`,
  },
  {
    question:
      "Can I buy a domain and WordPress hosting together from Nest Nepal?",
    answer: `Yes. We offer bundled domain + WordPress hosting plans to simplify your setup and save you time. You can register a domain and get hosting in one go.`,
  },
  {
    question:
      "Do you provide cPanel and email with your WordPress hosting plans?",
    answer: `Yes. All WordPress hosting plans at Nest Nepal come with cPanel, webmail access, and the ability to create professional email accounts under your domain.`,
  },
  {
    question: "Can I migrate my existing WordPress website to Nest Nepal?",
    answer: `  Yes. We offer free migration for WordPress websites, transferring your site files, databases, and settings without downtime.`,
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
