const menuItem = [
  {
    question: "What are Streams in Zoho Mail?",
    answer:
      "Streams in Zoho Mail turns your emails into social-style discussion threads, allowing your team to leave comments, share drafts, and assign project tasks easily.",
  },
  {
    question: "Is Zoho Mail fully compatible with Microsoft Outlook?",
    answer:
      "Yes. You can sync your Zoho Mail mailbox with Microsoft Outlook using standard IMAP/POP protocols, or run it natively on Desktops.",
  },
  {
    question: "Can we migrate our existing emails from Google Workspace?",
    answer:
      "Yes. Nest Nepal provides zero-downtime, secure migration from Google Workspace, Microsoft 365, or legacy IMAP servers.",
  },
  {
    question: `What is the maximum attachment size in Zoho Mail Premium?`,
    answer: `Zoho Mail Premium supports huge files, allowing users to attach and share documents of up to 1GB securely with colleagues.`,
  },
  {
    question: `What is S/MIME encryption and does Zoho Mail support it?`,
    answer: `Yes, Zoho Mail supports S/MIME, allowing you to digitally sign and encrypt emails to prevent interception and verify sender identity.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} title="Zoho Mail Related FAQs:" />;
}

export default FAQS;
