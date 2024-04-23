import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What types of hosting services does Nest Nepal offer?",
      answer: `Nest Nepal offers a range of hosting services including shared hosting, Cloud hosting, VPS hosting, dedicated servers, and reseller hosting.`,
    },
    {
      question:
        "How reliable is the uptime and performance of Nest Nepal's hosting?",
      answer: `Nest Nepal ensures 99.9% uptime and high performance with robust infrastructure and reliable server configurations. We strive to maintain excellent reliability for our clients' websites.`,
    },
    {
      question:
        "Does Nest Nepal offer customer support, and how responsive is it?",
      answer: `Yes, Nest Nepal provides customer support via various channels including phone, email, support ticket, and live chat. Our support team is highly responsive and dedicated to resolving issues promptly.`,
    },
    {
      question:
        "What security measures does Nest Nepal implement for its hosting services?",
      answer: `Nest Nepal employs advanced security measures such as SSL certificates, firewalls, malware scanning, and regular backups to safeguard websites and data hosted on our servers.`,
    },
    {
      question:
        "Is there a migration service available for transferring existing websites to Nest Nepal?",
      answer: `Yes, Nest Nepal offers migration service to help clients seamlessly transfer their existing websites to our hosting platform. Our team assists with the migration process to minimize downtime and ensure a smooth transition.`,
    },
    {
      question:
        "Can you explain the scalability options provided by Nest Nepal for hosting services?",
      answer: `Nest Nepal offers scalable hosting services that can accommodate growing business needs. Clients can easily upgrade their hosting plans or add resources such as CPU, RAM, and storage to scale their websites as required.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
