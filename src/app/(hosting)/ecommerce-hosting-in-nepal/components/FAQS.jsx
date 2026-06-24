const menuItem = [
  {
    question: "What is eCommerce Hosting?",
    answer: `eCommerce hosting represents a specialized infrastructure service optimized to run online stores with high-speed performance, secure checkout pages, and reliable database operations.`,
  },
  {
    question: " How are online store payments processed?",
    answer: `eCommerce stores process payments by integrating local gateway APIs like eSewa or Khalti, which securely authenticate user mobile banking or wallet transfers to confirm orders instantly. `,
  },
  {
    question: "How much does eCommerce hosting cost at Nest Nepal?",
    answer: `At Nest Nepal, our e-commerce hosting plans are designed to be affordable and scalable based on your business needs. Pricing starts at रू. 1,250 per month for the Basic Plan, which includes essential resources like 2GB LVE RAM, SSD storage, and unmetered bandwidth. For larger or more demanding websites, the Extreme Plan is available at रू. 4,000 per month, offering greater performance and advanced features. All plans come with free SSL, expert support, and website migration, ensuring great value for businesses of all sizes in Nepal.`,
  },
  {
    question: "Can I use my own domain name with eCommerce hosting?",
    answer: `Yes. You can easily connect your existing domain name to your hosting account, or register a new one directly through the control panel during setup. `,
  },
  {
    question: " Is a free website migration service provided for online stores?",
    answer: `Yes. Our technical engineers manage the complete transfer of your existing site assets, databases, and emails from other hosting companies with zero downtime and no fees. `,
  },
  {
    question:
      "Can I upgrade my hosting resources as my business scales?",
    answer: `Yes. You can instantly scale your physical RAM, CPU processing cores, and storage limits directly from your control panel whenever your customer base grows.`
  },
 
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
