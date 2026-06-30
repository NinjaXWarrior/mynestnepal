const menuItem = [
  {
    question: "Why choose Nest Nepal over foreign cloud hosting brands?",
    answer:
      "We deliver world-class global server networks combined with simple local payments, VAT invoices, and 24/7 local assistance in Nepal.",
  },
  {
    question: "Where are these international data centers located?",
    answer:
      "Our servers are located in premium cloud facilities across major global tech hubs in America, Europe, and the Asia-Pacific.",
  },
  {
    question: "How does global placement improve website speeds?",
    answer:
      "Placing your VPS near your foreign users significantly lowers network routing latency and delivers extremely fast page loading times.",
  },
  {
    question: "Can I choose which global data center zone to use?",
    answer:
      "Yes, you can easily select your preferred international server location from our plant so match your exact target audience base.",
  },
  {
    question: "Do these international plans provide full root access?",
    answer:
      "Yes, we grant you full root SSH access so your technical team can install custom operating systems, web panels, and software scripts.",
  },
];
import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
