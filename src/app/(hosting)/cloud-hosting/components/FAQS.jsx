import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What is Cloud Hosting?",
      answer: `Cloud hosting is a modern hosting solution where your application runs on a distributed network of virtual servers, offering better scalability, reliability, and performance compared to traditional hosting.`
    },
    {
      question:
        "Why choose cloud hosting in Nepal with Nest Nepal?",
      answer: `Nest Nepal provides optimized cloud infrastructure with fast NVMe storage, scalable resources, local payment options, automated backups, and reliable 24/7 support tailored for Nepal-based users.`,
    },
    {
      question:
        " Can I upgrade my cloud resources anytime?",
      answer: `Yes. You can instantly scale CPU, RAM, and storage based on your application needs without downtime or migration.`,
    },
    {
      question:
        "What kind of applications can run on cloud hosting?",
      answer: `Cloud hosting supports SaaS platforms, APIs, business applications, eCommerce stores, high-traffic websites, dashboards, and custom software solutions.`,
    },
    {
      question: "Does cloud hosting include backup and support services?",
      answer: `Yes. All cloud hosting plans include automated backups and access to expert technical support available 24/7.`,
    },
    
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
