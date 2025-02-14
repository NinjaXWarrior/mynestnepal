import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: " What is Google Cloud Console?",
      answer: `Google Cloud Console is a web-based interface provided by Google for managing resources and services on Google Cloud Platform. It allows users to deploy and manage applications, monitor resources, analyze data, and more.`,
    },
    {
      question:
        "Can I deploy applications with Google Cloud Console through Nest Nepal?",
      answer: `Yes, Nest Nepal offers seamless integration with Google Cloud Console, allowing users to deploy and manage applications efficiently. You can leverage the console's features to deploy and scale applications as needed.`,
    },
    {
      question: "What services can I manage with Google Cloud Console?",
      answer: `With Google Cloud Console, you can manage a wide range of services offered by Google Cloud Platform. This includes Compute Engine, App Engine, Kubernetes Engine, Cloud Storage, BigQuery, and more.`,
    },
    {
      question: "Is Google Cloud Console user-friendly for beginners?",
      answer: `Yes, Google Cloud Console is designed to be user-friendly, with an intuitive interface and guided workflows. Beginners can easily navigate through the console and perform various tasks without extensive technical knowledge.`,
    },
    {
      question: "Can I customize the dashboard in Google Cloud Console?",
      answer: `Yes, Google Cloud Console allows users to customize the dashboard according to their preferences. You can add or remove widgets, rearrange elements, and display metrics and resources relevant to your specific projects and workflows.`,
    },
    {
      question:
        "What are the benefits of accessing Google Cloud Console through Nest Nepal?",
      answer: `Accessing Google Cloud Console through Nest Nepal provides users with additional convenience and integration options. It allows for seamless management of Google Cloud services within the Nest Nepal platform, streamlining workflows and enhancing productivity.`,
    },
    {
      question:
        "How can I get support for Google Cloud Console-related issues through Nest Nepal?",
      answer: `Nest Nepal provides comprehensive support for Google Cloud Console-related issues through its dedicated support channels. Users can reach out to Nest Nepal's support team for assistance with any console-related queries or problems.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
