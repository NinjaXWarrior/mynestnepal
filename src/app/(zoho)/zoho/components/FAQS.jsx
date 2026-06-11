const menuItem = [
  {
    question:
      "Can we migrate our existing files and emails from Google or Microsoft to Zoho?",
    answer:
      "Yes, Nest Nepal provides complete, secure migration help to safely transfer your inbox history, contacts, and calendar schedules over to Zoho with zero data loss.",
  },
  {
    question:
      "What email storage limits do users receive with Zoho Workplace plans?",
    answer:
      "Depending on the tier you choose, users receive 5GB, 30GB, or 100GB of secure, dedicated mailbox storage alongside shared cloud space inside Zoho WorkDrive.",
  },
  {
    question:
      "Is an active internet connection required to write documents inside Zoho?",
    answer:
      "No, You can write and edit your documents completely offline, and all your file changes will sync automatically to your cloud drive once you are reconnected.",
  },
  {
    question:
      "Are my old Microsoft Word, Excel, and PowerPoint files compatible with Zoho?",
    answer:
      "Yes, All Zoho office editors are fully compatible with your existing files, letting you open, edit, and save Word, Excel, and PowerPoint data with no formatting changes.",
  },
  {
    question:
      "How does Zia AI assist teams inside the Zoho Workplace platform?",
    answer:
      "Zia acts as a built-in assistant, helping write emails, summarize long conversation threads, clean up spreadsheet errors, and generate automated slideshow outlines.",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
