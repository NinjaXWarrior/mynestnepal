import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question:
        "What is the free website migration service offered by Nest Nepal?",
      answer: `Nest Nepal offers a free website migration service that helps you transfer your existing website from your current hosting provider to our servers. Our team of experts handles the entire migration process, without any downtime and data loss.`,
    },
    {
      question: "How can I request a free website migration with Nest Nepal?",
      answer: `To request a free website migration, simply sign up for one of our hosting plans and contact our support team. Provide details of your current hosting provider, including login credentials and any specific requirements. Our team will coordinate with you to schedule the migration at a convenient time.`,
    },
    {
      question:
        "What types of websites can be migrated for free by Nest Nepal?",
      answer: `We can migrate a variety of websites, including WordPress, Joomla, Drupal, Magento, and custom-built sites. Our team has experience with different platforms and ensures a smooth transition regardless of your website's complexity.`,
    },
    {
      question:
        "Are there any hidden fees associated with the free website migration?",
      answer: `No, there are no hidden fees for our free website migration service. As long as you sign up for one of our hosting plans, the migration is completely free of charge.`,
    },
    {
      question: "How long does the website migration process take?",
      answer: `The duration of the website migration process depends on the size and complexity of your site. Most migrations are completed within 24-48 hours. We will provide you with an estimated timeline once we review your specific requirements.`,
    },
    {
      question: "Will my website data be safe during the migration process?",
      answer: `Yes, we prioritize the security and integrity of your website data during the migration process. Our experts follow strict protocols to ensure your data is transferred safely and securely, with no loss or corruption.`,
    },
    {
      question: "Can I migrate multiple websites for free with Nest Nepal?",
      answer: `Yes, you can migrate multiple websites for free with Nest Nepal, as long as each website is associated with an active hosting plan. Contact our support team to discuss the details and schedule the migrations accordingly.`,
    },
    {
      question: "What happens if I encounter issues after the migration?",
      answer: `If you experience any issues after the migration, our support team is available 24/7 to assist you. We offer comprehensive post-migration support to address any problems and ensure your website is running smoothly on our servers.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
