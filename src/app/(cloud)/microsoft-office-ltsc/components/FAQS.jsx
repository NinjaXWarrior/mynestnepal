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
    question: "What are the key features of Microsoft 365 for businesses?",
    answer: `Microsoft 365 for businesses offers features like email hosting, online collaboration, cloud storage, and security tools to enhance productivity and communication.`,
  },
  {
    question: "Is Microsoft 365 suitable for small businesses in Nepal?",
    answer: `Yes, Microsoft 365 is suitable for small businesses in Nepal, providing scalable solutions for communication, collaboration, and productivity.`,
  },
  {
    question: "Are there Microsoft 365 training programs available in Nepal?",
    answer: `Yes, you can find Microsoft 365 training programs and resources in Nepal to help users make the most of the software suite`,
  },
  {
    question: "Can I use Microsoft 365 on multiple devices in Nepal?",
    answer: `Yes, Microsoft 365 subscriptions typically allow users to install and use the software on multiple devices, providing flexibility in Nepal.`,
  },
  {
    question:
      "What security features does Microsoft 365 offer for businesses in Nepal?",
    answer: `Microsoft 365 provides advanced security features such as threat protection, data loss prevention, and identity management to safeguard business data in Nepal.`,
  },
  {
    question: "Is Microsoft 365 suitable for remote work in Nepal?",
    answer: `Yes, Microsoft 365's collaboration tools, cloud storage, and communication features make it well-suited for remote work scenarios in Nepal.`,
  },
  {
    question:
      "What support options are available for Microsoft 365 users in Nepal?",
    answer: `Microsoft offers online support, documentation, and community forums for Microsoft 365 users in Nepal. Additionally, Nest Nepal provides support services for users 24/7.`,
  },
  {
    question: "Can I customize Microsoft 365 plans for my business needs?",
    answer: `Yes, Microsoft 365 plans are often customizable to suit the specific needs and size of your business in Nepal. You can consult with Nest Nepal support team or check nestnepal.com website for further information about Microsoft 365 plans.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
