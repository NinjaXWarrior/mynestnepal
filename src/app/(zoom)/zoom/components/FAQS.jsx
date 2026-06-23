const menuItem = [
  {
    question: "What is ZoomMate and how does it assist users?",
    answer: `ZoomMate is the new AI-first workspace companion in Zoom Workplace that automatically summarizes meetings, drafts chats, and schedules tasks to increase team speed.`,
  },
  {
    question: "What is the maximum duration for a meeting on a paid Zoom license?",
    answer:
      "Paid Zoom plans like Pro and Business increase your maximum meeting duration from the free plan's 40-minute limit up to a full 30 hours per meeting.",
  },
  {
    question: "What is the function of Zoom digital signage?",
    answer:
      "It lets you turn empty office displays into dynamic communication screens, sharing real-time company updates, live meetings, and branding content.",
  },
  {
    question: "Is the Zoom Whiteboard included for free, or do we have to pay extra?",
    answer:
      "Buying a single Pro plan requires paying Rs 3,850/year extra for Whiteboard. However, it is included for free when purchasing more than five licenses or upgrading to Business",
  },
  {
    question: "Does Zoom offer automated meeting recaps and transcripts?",
    answer:
      "Yes, Zoom AI Companion can automatically record meetings, generate smart summaries with chapters, list action items, and share them via team chat.",
  },
 
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
