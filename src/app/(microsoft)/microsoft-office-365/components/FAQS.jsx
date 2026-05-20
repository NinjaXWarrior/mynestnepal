const menuItem = [
  {
    question: "What is Microsoft 365?",
    answer: `Microsoft 365 is a suite of cloud-based productivity tools, including apps like Word, Excel, PowerPoint, and collaboration services, offered by Microsoft.`,
  },
  {
    question: "How can I purchase Microsoft 365 in Nepal?",
    answer: `You can purchase Microsoft 365 subscriptions in Nepal through authorized Microsoft partner Nest Nepal.`,
  },
  {
    question: "Is Microsoft 365 suitable for remote work in Nepal?",
    answer: `Yes, Microsoft 365's collaboration tools, cloud storage, and communication features make it well-suited for remote work scenarios in Nepal.`,
  },
  {
    question: "Can I use Microsoft 365 on multiple devices in Nepal?",
    answer: `Yes, Microsoft 365 subscriptions typically allow users to install and use the software on multiple devices, providing flexibility in Nepal.`,
  },
  {
    question: "Can I customize Microsoft 365 plans for my business needs?",
    answer: `Yes, Microsoft 365 plans are often customizable to suit the specific needs and size of your business in Nepal. You can consult with Nest Nepal support team or check nestnepal.com website for further information about Microsoft 365 plans.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} title="Microsoft Office 365 Related FAQs:" />;
}

export default FAQS;
