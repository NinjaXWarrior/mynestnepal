const menuItem = [
  {
    question: "Is Microsoft Defender available as a standalone product?",
    answer: `Yes, Microsoft Defender is available as a standalone solution, especially for business use. At Nest Nepal, we offer Microsoft Defender for Endpoint, Business, Cloud, and more: licensed directly from Microsoft.`,
  },
  {
    question:
      "Why should I buy Microsoft Defender from Nest Nepal instead of using the free version in Windows?",
    answer: ` The free version offers basic protection. Our standalone Defender solutions include advanced features like EDR, threat analytics, ransomware protection, and cloud integration, ideal for businesses and serious users. Plus, you get local support and official licensing.`,
  },
  {
    question:
      "What’s the difference between Microsoft Defender for Endpoint and regular Microsoft Defender Antivirus?",
    answer: ` Microsoft Defender for Endpoint includes enterprise-grade features like attack surface reduction, endpoint detection and response (EDR), and threat intelligence. The regular antivirus is limited to basic home use.`,
  },
  {
    question:
      "Is Microsoft Defender enough to protect my business from ransomware?",
    answer: ` Yes. Microsoft Defender has built-in anti-ransomware capabilities, including controlled folder access, behavioral monitoring, and automatic remediation. It’s one of the top solutions for ransomware prevention and recovery.`,
  },
  {
    question: "What platforms does Microsoft Defender support?",
    answer: `Microsoft Defender works on Windows, macOS, Android, iOS, and Linux (for certain business solutions). We can help with cross-platform deployment.`,
  },
  {
    question: "Can I try Microsoft Defender before buying?",
    answer: `Yes! We offer free trial access to eligible business customers. Contact us for a consultation and trial license setup.`,
  },
  {
    question:
      "How is Microsoft Defender different from other antivirus software like AvastNorton?",
    answer: ` Microsoft Defender offers seamless integration with Windows, Azure, and Microsoft 365, along with enterprise-grade features like EDR, XDR, and automated response,  all managed in a unified security console.`,
  },
  {
    question: "Can I use Microsoft Defender with a VPN?",
    answer: ` Yes. Defender works alongside most VPNs. However, it doesn’t include a built-in VPN. You can pair it with a trusted VPN service for full protection.`,
  },
  {
    question: "Can Microsoft Defender detect zero-day threats?",
    answer: ` Yes. With AI-powered detection, Defender can identify zero-day threats using behavioral analysis and machine learning.`,
  },
  {
    question: "What is Microsoft Defender for Business, and who should use it?",
    answer: ` Defender for Business is ideal for small to mid-sized companies needing enterprise-grade protection without a large IT team. It includes threat protection, EDR, and automated investigation tools.`,
  },
  {
    question: "How does Microsoft Defender for Endpoint help with compliance?",
    answer: `Defender supports compliance frameworks like ISO, GDPR, and NIST by providing detailed audit logs, vulnerability management, and automated threat reports.`,
  },
  {
    question:
      "How do I renew or upgrade my Defender license through Nest Nepal?",
    answer: `Just contact us directly. We handle renewals, upgrades, and plan changes for all Microsoft Defender products.`,
  },
  {
    question: "Is buying Defender from Nest Nepal secure and legal?",
    answer: ` Absolutely. We are a certified Microsoft Partner, authorized to sell Defender solutions in Nepal. All licenses are genuine, secure, and directly supported by Microsoft.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
