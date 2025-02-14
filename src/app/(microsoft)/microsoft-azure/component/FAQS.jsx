const menuItem = [
  {
    question: "What is Azure hosting, and how does Nest Nepal support it?",
    answer: `Microsoft 365 is a suite of cloud-based productivity tools, including apps like Word, Excel, PowerPoint, and collaboration services, offered by Microsoft.`,
  },
  {
    question: "Can I migrate my existing applications to Azure with the help of Nest Nepal?",
    answer: `You can purchase Microsoft 365 subscriptions in Nepal through authorized Microsoft partner Nest Nepal.`,
  },
  {
    question: "What are the Azure services provided by Nest Nepal?",
    answer: `Microsoft 365 for businesses offers features like email hosting, online collaboration, cloud storage, and security tools to enhance productivity and communication.`,
  },
  {
    question: "Does Nest Nepal offer Azure cost optimization services?",
    answer: `Yes, Microsoft 365 is suitable for small businesses in Nepal, providing scalable solutions for communication, collaboration, and productivity.`,
  },
  {
    question: "How does Nest Nepal ensure the security of Azure-hosted data?",
    answer: `Yes, you can find Microsoft 365 training programs and resources in Nepal to help users make the most of the software suite`,
  },
  
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
