const menuItem = [
  {
    question: "What is Cloud Hosting? ",
    answer: `Cloud hosting uses multiple servers to ensure fast performance, minimal downtime, and easy scalability. Nest Nepal’s Cloud Hosting brings reliable, flexible hosting for businesses, e-commerce, and blogs in Nepal.`,
  },
  {
    question: "Why is Cloud Hosting preferred?",
    answer:
      "It’s scalable, secure, and cost-efficient. Cloud hosting handles traffic spikes easily, offers high uptime with multiple servers, and uses a pay-as-you-go model.",
  },
  {
    question: "What’s the architecture of Nest Nepal’s Cloud Hosting?",
    answer:
      "It’s layered into Physical, Platform, Application, Data, and Security layers — ensuring scalability, security, and smooth performance.",
  },
  {
    question: "Cloud Hosting vs Shared Hosting — what’s the difference?",
    answer:
      "Shared hosting shares one server; cloud hosting uses many. Cloud hosting offers better speed, uptime, and scalability without resource competition.",
  },
  {
    question: "How secure is your cloud hosting?",
    answer:
      "We provide encryption, intrusion detection, regular audits, data center surveillance, and automated backups. Users should also follow best security practices.",
  },
  {
    question: "How do you handle traffic spikes?",
    answer:
      "We auto-scale CPU, RAM, and bandwidth during surges and balance traffic across servers for zero downtime.",
  },
  {
    question: "Can I host multiple websites?",
    answer:
      "Yes! Cloud Thikka (1 site), Cloud Ramro (5 sites), Cloud Babaal (unlimited sites).",
  },
  {
    question: "Is there a limit on email accounts?",
    answer:
      "No hard limits — Cloud Thikka (10 emails), Cloud Ramro (50 emails), Cloud Babaal (unlimited emails).",
  },
  {
    question: "Can I deploy Python, Node.js, or Ruby apps?",
    answer:
      "Absolutely. We offer full support for Python, Node.js, and Ruby on all plans.",
  },
  {
    question: "Do you offer website migration?",
    answer:
      "Yes. We migrate websites, databases, emails, and domains with minimal downtime. Contact support for plan-specific details.",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
