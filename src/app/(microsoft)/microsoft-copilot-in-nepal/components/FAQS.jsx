const menuItem = [
  {
    question:
      "Why should local businesses deploy Microsoft Copilot through Nest Nepal?",
    answer: `We don't just provide software, we back your AI tools with unique configurations and dedicated 24/7 local support optimized specifically for growing Nepali businesses.`,
  },
  {
    question:
      "What type of document and file analysis features does Copilot support?",
    answer: `Microsoft Copilot lets users upload PDFs, spreadsheets, and text documents to quickly summarize key points, analyze complex data sets, and extract critical business information instantly.`,
  },
  {
    question: "How does the AI audio summary feature work for teams?",
    answer: `Microsoft Copilot enables your team to instantly convert text files, documents, and business topics into AI-powered, podcast-style audio summaries to streamline internal knowledge sharing.`,
  },
  {
    question: "On which devices can clients access our Copilot services?",
    answer: `Our solutions are fully cross-platform. You can deploy Copilot online for real-time desktop assistance on Mac and PC, or via mobile apps for productivity.`,
  },
  {
    question: 'What exactly does Copilot\'s "Smart Mode" feature do?',
    answer: `Smart Mode dynamically adapts to your team's workflow, delivering rapid answers for simple everyday tasks and shifting to deeper contextual insights when handling complex projects.`,
  },
  {
    question: "What unique visual elements do our Copilot plans provide?",
    answer: `Beyond plain text, Copilot delivers rich, visually enhanced responses featuring charts, graphics, structured summaries, and real-time web data to ensure a deeper understanding of information.`,
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
