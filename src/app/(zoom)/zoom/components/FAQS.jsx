const menuItem = [
  {
    question: "How does Nest Nepal help provide Zoom Services?",
    answer: `Nest Nepal provides Zoom setup, integration, and support services, ensuring smooth, high-quality virtual meetings and webinars.`,
  },
  {
    question: "Why should I choose Nest Nepal's Zoom services?",
    answer:
      "You should choose Nest Nepal as we offer hassle-free installation, custom zoom solutions tailored for your business, and 24/7 technical support. We also ensure safe and private meetings.",
  },
  {
    question: "What types of Zoom services does Nest Nepal provide?",
    answer:
      "Nest Nepal provides the following services including Zoom meetings & webinars to host secure video meetings and conferences, Zoom cloud recording to store meeting recordings, Zoom API & integration to connect with CRM, LMS, and business tools as well as Zoom training & support.",
  },
  {
    question: "Can Zoom be integrated with my existing business tools?",
    answer:
      "Zoom includes real-time screen sharing, interactive whiteboarding, breakout rooms, live chat, file sharing, and AI-powered productivity tools, as well as integration with third-party platforms like Google Workspace, Microsoft 365, Zoho, Slack, and many more.",
  },
  {
    question: "How many participants can join a Zoom meeting?",
    answer:
      "Zoom supports meetings for up to 1,000 participants, depending on your plan. The basic plan allows 100 participants, while Zoom Enterprise plans provide expanded meeting capacities and advanced features.",
  },
  {
    question: "Can I record Zoom meetings and access them later?",
    answer:
      "Zoom offers cloud and local recording options, allowing you to save, share, and review meetings anytime. Automated transcription and AI-powered summaries are also available for quick meeting insights.",
  },
  {
    question: "How much does it cost to use Zoom with Nest Nepal's services?",
    answer:
      "Zoom offers various pricing plans, and Nest Nepal provides customized Zoom services based on your business needs. Contact us for a free consultation & pricing details.",
  },
  {
    question: "How do I get started with Nest Nepal's Zoom services?",
    answer:
      "Getting started is simple! Contact Nest Nepal for expert Zoom setup, integration, and support to enhance your virtual meetings and collaborations.",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
