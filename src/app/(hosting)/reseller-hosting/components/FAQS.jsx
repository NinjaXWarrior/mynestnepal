const menuItem = [
  {
    question: "What is Reseller Hosting in Nepal?",
    answer: `Reseller hosting is a service where bulk server resources are purchased and partitioned into smaller web packages to sell directly to local clients for recurring revenue streams.`,
  },
  {
    question: "What is the function of CageFS security?",
    answer: `CageFS operates as a virtualized file system encapsulating each client account to stop cross-site malware transmission and block unauthorized directory file system access`,
  },
  {
    question: "Why choose reseller hosting from Nest Nepal?",
    answer: `We provide white-label control panels, local payment options, and 24/7 expert support to help you launch and grow your own hosting business smoothly without any issues.`,
  },
  {
    question:
      "Can server resources be scaled as client bases grow?",
    answer: `Yes, on-demand platform scaling allows immediate allocation upgrades for storage, memory, and processing power from the administrative dashboard without causing service downtime.`,
  },
  {
    question: " Who provides technical support to end clients?",
    answer: `Resellers remain responsible for primary client support, though complex backend infrastructure issues can be escalated directly to expert engineers around the clock`,
  },

];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
