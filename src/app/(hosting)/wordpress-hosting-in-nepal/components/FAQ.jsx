const menuItem = [
  {
    question:
      "What is WordPress hosting, and how is it different from regular hosting?",
    answer: `WordPress hosting is normally optimized to run WordPress sites efficiently. Unlike average hosting, it comes with pre-configured WordPress environments that are installed with performance that is faster, providing more robust security with automatic updates. This makes it best for bloggers, businesses, and developers who use WordPress.`,
  },
  {
    question: "Why should you choose Nest Nepal for WordPress Hosting?",
    answer: `Nest Nepal offers local support, blazing-fast SSD servers, free SSL, one-click WordPress installation, automatic backups, and startup to large-scale site plans. We are the most trusted by bloggers and businesses throughout Nepal for reliable WordPress hosting.`,
  },
  {
    question: "Why do I need WordPress hosting?",
    answer: `Dedicated hosting plans for WordPress sites offer improved speed, stability, and ease of use. Eliminating the need for manual setup leads to faster website loading times and better security measures specific to WordPress.`,
  },
  {
    question: "What are the advantages WordPress hosting?",
    answer: `Speed of the pages would be faster, better security, and easy management of WordPress. Alongside, with Nest Nepal, websites in Nepal will support local support and resource scalability.`,
  },
  {
    question:
      "Is WordPress hosting suitable for large websites with high traffic?",
    answer: `Yes. WordPress hosting, especially cloud or VPS-based, is quite good for larger or high-traffic websites. Nest Nepal has plans with resource scaling so that they are able to handle traffic spikes without having any downtime.`,
  },
  {
    question: "Can I use WordPress hosting for an e-commerce website?",
    answer: `Of course. Sponsored WordPress hosting by Nest Nepal supports WooCommerce and other eCommerce plugins, with engineered excellence in performance, renowned SSL security, and uptime for running and managing an online store in Nepal.`,
  },
  {
    question: "What is the price of WordPress Hosting in Nepal at Nest Nepal?",
    answer: `Our pricing is very friendly to the budget, developed with the vision that it should be suitable for everyone who might be starting a blog or running a business. These plans start at a very affordable rate, and you are also open to flexible upgrades in regard to traffic and resource needs.`,
  },
  {
    question: "Can I buy a domain name with WordPress hosting at Nest Nepal?",
    answer: `Yes, we have bundled domain plus WordPress hosting plans to smoothen your process and save your time so you can purchase both the domain as well as hosting in one place.`,
  },
  {
    question:
      "Do you provide cPanel and email with your WordPress hosting plans?",
    answer: `Yes. These are cPanel versions of all WordPress hosting plans at Nest Nepal in which you will have webmail access and also be able to create professional email accounts under your domain.`,
  },
  {
    question: "Can I move my existing WordPress website to Nest Nepal?",
    answer: `Yes. We provide a free WordPress website migration service that includes moving files, databases, and settings without any downtime`,
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
