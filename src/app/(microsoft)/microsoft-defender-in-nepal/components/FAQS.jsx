const menuItem = [
  {
    question: "What is Microsoft Defender and how can it help your business?",
    answer: `Microsoft Defender is an advanced cybersecurity solution that protects computers, servers, and business data from malware, ransomware, phishing attacks, and other online threats. It helps organizations strengthen security and reduce the risk of data breaches.`,
  },
  {
    question:
      "Does Nest Nepal provide Microsoft Defender licenses in Nepal?",
    answer: ` Yes. Nest Nepal offers genuine Microsoft Defender licenses in Nepal along with local assistance for purchasing, activation, deployment, and ongoing support.`,
  },
  {
    question:
      ". Can Nest Nepal help with Microsoft Defender setup and configuration?",
    answer: `Yes. Our team can assist with installation, policy configuration, device onboarding, and security best practices to ensure your organization gets the most from Microsoft Defender.`,
  },
  {
    question:
      " Is Microsoft Defender suitable for small and medium-sized businesses?",
    answer: `Yes. Microsoft Defender is designed for businesses of all sizes and provides enterprise-grade protection for workstations, laptops, and servers without requiring a large IT team.`,
  },
  {
    question: "What threats does Microsoft Defender protect against?",
    answer: `Microsoft Defender helps protect against ransomware, viruses, malware, phishing attacks, malicious websites, credential theft, and other modern cyber threats targeting businesses.`,
  },
  {
    question: "Why buy Microsoft Defender from Nest Nepal instead of purchasing directly?",
    answer: `Purchasing through Nest Nepal gives you local billing, local technical support, guidance on choosing the right license, and assistance with deployment and management from a Nepal-based team.`,
  }
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
