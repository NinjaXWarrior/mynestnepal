const menuItem = [
  {
    question: "Why should businesses purchase Microsoft 365 licenses through Nest Nepal?",
    answer: `As an official Microsoft Partner, we guarantee 100% genuine corporate licenses, professional software implementation, fully compliant local VAT invoicing, and dedicated 24/7 local technical support designed specifically for businesses in Nepal.`,
  },
  {
    question: "How much cloud storage space does each person get to save files?",
    answer: `Every single user gets a massive 1TB of secure OneDrive cloud storage space. This gives your staff plenty of room to save large business files, photos, and documents safely.`,
  },
  {
    question: "What is the maximum participant capacity for virtual meetings and video calls?",
    answer: `Our Basic, Standard, and Premium packages let you host large digital meetings, video conferences, and webinars accommodating up to 300 active online users or team members seamlessly.`,
  },
  {
    question: "Can we run our Microsoft 365 business applications on a Mac computer?",
    answer: `Yes. Our licenses allow your team members to seamlessly install and run the official apps across Windows PCs, Macs, Android tablets, and iOS mobile devices.`,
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
