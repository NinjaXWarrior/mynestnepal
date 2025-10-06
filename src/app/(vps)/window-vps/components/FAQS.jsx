const menuItem = [
  {
    question: "What is Windows VPS Hosting ?",
    answer:
      "Windows VPS Hosting is a type of web hosting where a virtual private server runs on a Windows operating system, offering dedicated resources and greater control compared to shared hosting.",
  },
  {
    question:
      "How does Nest Nepal ensure the security of Windows VPS Hosting ?",
    answer:
      "Nest Nepal ensures security through advanced firewalls, regular security updates, malware scanning, and DDoS protection to safeguard your VPS environment.",
  },
  {
    question: "Can I upgrade my Windows VPS plan later?",
    answer:
      "Yes, you can easily upgrade your Windows VPS plan at any time to accommodate increased resource needs or traffic growth.",
  },
  {
    question: "How do I manage my Windows VPS Hosting account?",
    answer:
      "You can manage your Windows VPS Hosting account through our user-friendly control panel, which allows you to monitor performance, manage resources, and install applications.",
  },
  {
    question: "What are the benefits of using Windows VPS Hosting over shared hosting?",
    answer:
      "Windows VPS Hosting provides dedicated resources, improved performance, enhanced security, and greater customization options compared to shared hosting.",
  },
  {
    question: "Can I install custom software on my Windows VPS?",
    answer:
      "Yes, you have full administrative access to install and configure any software that is compatible with your Windows VPS.",
  },
  {
    question:
      "What versions of Windows Server are supported by Nest Nepal?",
    answer:
      "Nest Nepal supports various versions of Windows Server, including Windows Server 2016, 2019, and the latest 2022 edition.",
  },
  {
    question:
      "Can I host multiple websites on a single Windows VPS?",
    answer:
      "Yes, you can host multiple websites on a single Windows VPS, depending on the resources and capacity of your chosen plan.",
  },
  {
    question:
      "How does Nest Nepal handle backups for Windows VPS Hosting?",
    answer:
      "Nest Nepal provides regular automated backups to ensure your data is safe and can be restored quickly in case of any issues.",
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
