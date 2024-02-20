import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What are your customer support hours?",
      answer: `Our customer support team is available 24/7 to assist you with any inquiries or issues you may have.`,
    },
    {
      question: "Do you offer technical support for website or server issues?",
      answer: `Yes, we provide technical support for website and server-related issues. Our team of experts is here to help you troubleshoot and resolve any technical challenges you encounter.`,
    },
    {
      question:
        "Can I schedule a call with a customer support representative?",
      answer: `Yes, you can schedule a call with one of our customer support representatives by submitting a request through our contact form or live chat. You can also reach out to us via email or phone directly.`,
    },
    {
      question:
        "Is my contact information kept confidential?",
      answer: `Yes, we prioritize the privacy and security of our customers' information. Your contact information is kept confidential and used solely for communication purposes related to your inquiries or support requests.`,
    },
    {
      question: "Do you have a physical office location I can visit?",
      answer: `Yes, we have physical office locations where you can visit us during office hour operations at Bhanimandal, Ekantakuna, Lalitpur.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
