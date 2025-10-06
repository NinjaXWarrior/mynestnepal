import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What is Cloud Hosting?",
      answer: `Unlike traditional hosting, which depends on a single server, cloud hosting distributes resources across multiple servers, ensuring high performance, minimal downtime, and seamless traffic handling. With on-demand resource scaling and built-in redundancy, it’s an ideal solution for businesses and websites needing fast, secure, and resilient hosting.

Nest Nepal’s Cloud Hosting uses multiple interconnected servers to provide online scalability, reliability, and flexibility for businesses, e-commerce sites, and even bloggers in Nepal.
`,
    },
    {
      question:
        "Why is Cloud Hosting preferred compared to other alternative hostings?",
      answer: `Cloud hosting offers a powerful, secure, and cost-efficient solution for businesses of all sizes. Customers can easily scale resources up or down to handle traffic spikes without downtime. Cloud Hosting also consists of multiple servers to ensure high uptime. It follows a pay-as-you-go pricing model and consists of advanced encryption and even intrusion detection.`,
    },
    {
      question:
        "What is the architecture of Nest Nepal’s cloud hosting services?",
      answer: ` The architecture consists of the following layers: Physical Layer with both physical and virtual resources, Platform Layer for building, testing, and deploying applications, Application Layer made up of the deployed web & mobile apps, Data Layer for all the storage solutions, and Security Layer for advanced data protection. Nest Nepal’s cloud services are structured into multiple layers for scalability, security, and efficiency.`,
    },
    {
      question:
        "What are the major differences between Cloud and Shared Hosting?",
      answer: `Shared Hosting allows multiple websites to share resources on a single server, leading to performance limitations and less scalability. Cloud Hosting uses a network of servers to dynamically allocate resources, ensuring higher scalability, flexibility, and uptime.<br>Cloud Hosting is considered advantageous over Shared Hosting as users can perform better due to no resource competition. It is also highly reliable as it is not dependent on a single server. Users can also easily upgrade resources based on traffic demand.`,
    },
    {
      question: "How secure is cloud hosting?",
      answer: `Nest Nepal’s cloud hosting is built with robust security measures to protect your data and applications, such as Data Encryption, Intrusion Detection, and Regular Security Audits. We also offer data center access controls & surveillance to prevent breaches, along with automated data backups. While Nest Nepal provides strong security, users are also advised to enable strong passwords, update software, and follow best practices to enhance protection.`,
    },
    {
      question: "How does your cloud hosting handle traffic spikes?",
      answer: `Nest Nepal’s cloud hosting, like every other cloud hosting service, is designed to efficiently manage sudden traffic surges. Our hosting can instantly scale resources by adjusting CPU, RAM, and bandwidth to meet demand. There’s also the process of distributing traffic across multiple servers to prevent crashes & slowdowns. We also ensure fast loading times and zero downtime, even during peak traffic.`,
    },
    {
      question: "Can I host multiple websites on your cloud hosting?",
      answer: ` Nest Nepal’s cloud hosting supports multiple websites, depending on your plan. While our Cloud Thikka plan can host one website, our Cloud Ramro can host up to five websites, and Cloud Babaal has unlimited website hosting capability. However, we advise you to review each plan’s features to choose the best option for your hosting needs.`,
    },
    {
      question:
        "Is there a limit on the number of email accounts I can create with cloud hosting?",
      answer: `Our Cloud hosting provides flexibility to set up emails for teams, businesses, and organizations without any restrictions. You can create multiple email accounts based on your hosting plan. You can create up to 10 email accounts with Cloud Thikka. With Cloud Ramro, create up to 50 email accounts, and Cloud Babaal allows you to create unlimited email accounts.`,
    },
    {
      question:
        "Are there deployment options available for Python, Node.js, and Ruby applications?",
      answer: `Nest Nepal’s cloud hosting supports Python, Node.js, and Ruby for application deployment on all plans (Cloud Thikka, Cloud Ramro, Cloud Babaal). You can seamlessly deploy and run your Python web apps, Node.js servers, or Ruby on Rails projects, with full support for these technologies.`,
    },
    {
      question:
        "Does Nest Nepal provide website migration services for customers switching from another hosting provider?",
      answer: ` Yes. Nest Nepal offers seamless website migration services, including migration for static websites, WordPress sites, and e-commerce platforms. We securely transfer files, databases, and domain settings. We also assist with email account configuration. We ensure minimal disruption during migration by scheduling the process at a convenient time. But the migration availability and details may vary depending on the hosting plan. So, please contact support for more info.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
