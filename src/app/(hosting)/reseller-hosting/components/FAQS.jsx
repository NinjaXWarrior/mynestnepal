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
    question: "What is Web Host Manager?",
    answer: `Web Host Manager represents an administrative control panel utilized to partition bulk storage space, establish server resource limits, and configure individual client packages`,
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
