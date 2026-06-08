const menuItem = [
  {
    question: "Why should businesses choose Nest Nepal for Microsoft Office LTSC?",
    answer: `Nest Nepal offers genuine perpetual licensing, smooth installation and configuration across your organization, with 24/7 local technical support.`,
  },
  {
    question: "Do we need an internet connection to run Office LTSC 2024?",
    answer: `No. Once the software is set up and activated on your machine, you can run all applications fully offline without any active internet dependencies or automatic changes.`,
  },
  {
    question: "Does Office LTSC 2024 include OneDrive cloud storage?",
    answer: `No. Unlike Microsoft 365, Office LTSC 2024 is an on-premises product and does not include OneDrive cloud storage or Microsoft Teams applications.`,
  },
  {
    question: "Can we run our Office LTSC 2024 business applications on a Mac?",
    answer: `Yes. Office LTSC 2024 is fully compatible with Mac computers, allowing your team to run classic Office applications on their preferred devices.`,
  },
  {
    question: "Does Office LTSC 2024 receive new features over time?",
    answer: `No. It gets regular security updates and stability patches, but its core features remain locked in time so your staff has a highly stable work environment.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
