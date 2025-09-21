import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question:
        "What is the free website migration service offered by Nest Nepal?",
      answer: `We will transfer your current website for free from your current host to our servers. Our staff takes care of everything, saving you from experiencing outages or losing any of your data.`,
    },
    {
      question: "How can I request a free website migration with Nest Nepal?",
      answer: `Simply contact our support staff after enrolling in one of our hosting plans. Provide us with your login credentials and current hosting information, along with any special requests you may have. We'll collaborate with you to determine a convenient time for the move.`,
    },
    {
      question:
        "What types of websites can be migrated for free by Nest Nepal?",
      answer: `Almost anything can be moved by us, including custom-built websites, WordPress sites, Joomla, Drupal, and Magento. Complexity is typically not an issue because our team has experience with a wide range of platforms.`,
    },
    {
      question:
        "Are there any hidden fees associated with the free website migration?",
      answer: `No surprise fees, sorry. The migration won't cost you a rupee more as long as you have one of our hosting plans.`,
    },
    {
      question: "How long does the website migration process take?",
      answer: `The majority of moves take place in 24 to 48 hours, depending on how large and complex your website is. After examining your current situation, we will provide you with a reasonable timeline.`,
    },
    {
      question: "Will my website data be safe during the migration process?",
      answer: `Of course. To ensure that everything moves over undamaged, we handle your belongings with care and adhere to stringent protocols. Under our supervision, no data is lost or corrupted.`,
    },
    {
      question: "Can I migrate multiple websites for free with Nest Nepal?",
      answer: `Yes, provided that every website has a separate hosting plan with us. Simply speak with our support staff, and we'll determine the most efficient way to arrange everything.`,
    },
    {
      question: "What happens if I encounter issues after the migration?",
      answer: `If something goes wrong after the move, our support staff is available around-the-clock. We stay to make sure everything is functioning properly rather than simply dumping your website onto our servers and leaving.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
