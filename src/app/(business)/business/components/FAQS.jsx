import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question:
        "What is business hosting, and how is it different from other hosting plans?",
      answer: `Business hosting is a specialized hosting service designed for businesses, offering advanced features, higher performance, and increased resources compared to standard hosting plans.`,
    },
    {
      question: "Why is business hosting important for my company's website?",
      answer: `Business hosting ensures higher reliability, faster loading times, and better security, which are crucial for maintaining a professional online presence.`,
    },
    {
      question: "What features should I look for in a business hosting plan?",
      answer: `Look for features such as dedicated resources, robust security measures, scalability, excellent customer support, and performance optimization tools.`,
    },
    {
      question:
        "Can I upgrade from a shared hosting plan to a business hosting plan?",
      answer: `Yes, Nest Nepal allows seamless upgrades from shared hosting to business hosting as your website grows.`,
    },
    {
      question:
        "How does business hosting contribute to website performance and speed?",
      answer: `Business hosting provides dedicated resources, faster servers, and optimized configurations, resulting in improved website performance and loading speeds.`,
    },
    {
      question:
        "Is business hosting suitable for e-commerce websites and online stores?",
      answer: `Yes, business hosting is ideal for e-commerce sites, offering the performance and security required for handling online transactions.`,
    },
    {
      question:
        "What security measures are included in business hosting packages?",
      answer: `Business hosting typically includes advanced security features like SSL certificates, firewalls, malware scanning, and regular backups to protect your website.`,
    },
    {
      question:
        "Can I host multiple domains under a single business hosting account?",
      answer: `Yes, Nest Nepal’s business hosting plans support hosting multiple domains, allowing you to manage several websites from one account.`,
    },
    {
      question:
        "How does business hosting support scalability for growing businesses?",
      answer: `Business hosting plans are designed to be scalable, allowing you to easily upgrade resources as your business expands and website traffic increases.`,
    },
    {
      question:
        "Are there any specific technical requirements for choosing a business hosting plan?",
      answer: `While requirements may vary, businesses should consider factors like server performance, storage space, bandwidth, and the ability to run specific applications.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
