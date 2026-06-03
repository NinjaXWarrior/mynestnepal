import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "How does Gemini AI assist employees in daily document work ?",
      answer: `Gemini AI helps streamline office tasks by generating professional emails, analyzing spreadsheet data, creating presentations, and summarizing long documents for faster workflow execution. `,
    },
    {
      question:
        "What advantages does business Gmail offer over free email accounts?",
      answer: `Business Gmail provides a secure, ad-free email system with a custom domain, enhanced anti-phishing protection, and a professional interface designed for reliable communication. `,
    },
    {
      question: "Can teams collaborate on documents in real time? ",
      answer: `Google Docs, Sheets, and Slides support real-time collaboration, enabling multiple users to edit simultaneously, track changes, and work together efficiently from any location.`,
    },
    {
      question:
        "How do calendars and booking tools prevent scheduling conflicts?",
      answer: `Google Calendar with automated scheduling and live availability syncing helps teams organize meetings easily and eliminates manual back-and-forth coordination.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
