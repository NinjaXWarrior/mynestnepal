const menuItem = [
  {
    question: "What Adobe Creative Cloud services does Nest Nepal offer?",
    answer: `Microsoft 365 is a suite of cloud-based productivity tools, including apps like Word, Excel, PowerPoint, and collaboration services, offered by Microsoft.`,
  },
  {
    question: "Can I purchase Adobe Creative Cloud through Nest Nepal?",
    answer: `You can purchase Microsoft 365 subscriptions in Nepal through authorized Microsoft partner Nest Nepal.`,
  },
  {
    question: "Does Nest Nepal provide support for Adobe Creative Cloud users?",
    answer: `Microsoft 365 for businesses offers features like email hosting, online collaboration, cloud storage, and security tools to enhance productivity and communication.`,
  },
  {
    question: "What are the benefits of buying Adobe Creative Cloud from Nest Nepal? ",
    answer: `Yes, Microsoft 365 is suitable for small businesses in Nepal, providing scalable solutions for communication, collaboration, and productivity.`,
  },
  {
    question: "Can I upgrade or change my Adobe Creative Cloud plan with Nest Nepal?",
    answer: `Yes, you can find Microsoft 365 training programs and resources in Nepal to help users make the most of the software suite`,
  },
 
 
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
