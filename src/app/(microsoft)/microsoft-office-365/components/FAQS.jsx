const menuItem = [
  {
    question: "Why should businesses purchase Microsoft Office 365 licenses through Nest Nepal?",
    answer: `Nest Nepal provides 100% genuine licenses with local NPR billing, tax-compliant VAT invoicing, and 24/7 local technical assistance, removing all international payment caps.`,
  },
  {
    question: "How much cloud storage space does each person get to save files?",
    answer: `Every user receives 1TB of highly secure OneDrive cloud storage to safely back up and access large business files, documents, and spreadsheets from any device.`,
  },
  {
    question: "What is the maximum participant capacity for virtual meetings and video calls?",
    answer: `User can host secure high-definition video calls, team meetings, and virtual webinars for up to 300 active participants inside Microsoft Teams.`,
  },
  {
    question: "Can we run our Microsoft 365 business applications on a Mac?",
    answer: `Yes, absolutely. Every user license allows your team to run the fully featured Word, Excel, PowerPoint, and Outlook apps on macOS, as well as on Windows PCs, tablets, and smartphones.`,
  },
  {
    question: "What happens to our data if a Microsoft 365 subscription expires?",
    answer: `Your data remains safe. Microsoft provides a 90-day grace period where apps run in read-only mode, giving your admins ample time to export your business files.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} title="Microsoft Office 365 Related FAQs:" />;
}

export default FAQS;
