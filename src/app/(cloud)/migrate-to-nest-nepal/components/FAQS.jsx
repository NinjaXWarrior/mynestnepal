import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question:
        "Will my website go offline during the migration process?",
      answer: `No, we keep your old server active while syncing data to Nest Nepal, guaranteeing your web visitors experience zero downtime or lag.`,
    },
    {
      question: "How long does a standard website migration take?",
      answer: `Most migrations are completed by our team within 2 to 24 hours, depending on your overall database size and file storage complexity.`,
    },
    {
      question:
        "Does Nest Nepal charge any extra fees to move my website files?",
      answer: `No, we offer our expert website migration services completely free of charge with every active web or cloud hosting package you purchase.`,
    },
    {
      question:
        "Can Nest Nepal migrate my corporate emails and records?",
      answer: `Yes, we securely transfer your entire cPanel configuration, including all inbox contents, email routing accounts, and custom filters.`,
    },
    {
      question: "What information do I need to provide for the migration?",
      answer: `You simply need to share your current hosting control panel login details or provide a complete archive backup file to our team.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
