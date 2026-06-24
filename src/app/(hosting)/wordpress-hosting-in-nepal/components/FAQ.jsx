const menuItem = [
  {
    question:
      "What is WordPress hosting in Nepal?",
    answer: `WordPress hosting is a specialized service optimized specifically for WordPress websites. It includes features like automatic updates, enhanced security, daily backups, and performance tuning designed to keep your WordPress site fast and secure.`,
  },
  {
    question: "Do I need technical skills to manage WordPress?",
    answer: `Not at all. We handle updates, security patches, backups, and performance optimization. You simply create content and manage your site through the WordPress dashboard.
`,
  },
  {
    question: "Is WordPress hosting different from shared hosting?",
    answer: `Yes. WordPress hosting is optimized specifically for WordPress with better performance, built-in caching, and enhanced security. Shared hosting runs any website but lacks WordPress-specific optimizations.`,
  },
  {
    question: "Can I host multiple WordPress sites?",
    answer: `Yes. Higher-tier plans allow multiple websites. You can manage all your WordPress sites from a single dashboard.`,
  },
  {
    question:
      "How do I migrate my existing WordPress site?",
    answer: `We handle the migration for you at no cost. Just share your current hosting details, and we move everything - files, databases, and settings with zero downtime.`,
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
