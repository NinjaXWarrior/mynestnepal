const menuItem = [
  {
    question: "Where is the VPS server physically located?",
    answer:
      "Our VPS is hosted within local data centers in Thapathali to eliminate network latency and maximize response speeds for regional traffic.",
  },
  {
    question: "How does the local network architecture prevent lag? ",
    answer:
      "Local network architecture uses high-capacity connections to local ISPs, which ensures fast application data transfers and minimal network routing lag.",
  },
  {
    question: "Is there a bandwidth limit on your VPS hosting packages?",
    answer:
      "Yes, Nest Nepal provides generous bandwidth allocations up to 20 TB monthly to allow your high-traffic corporate applications to run smoothly.",
  },
  {
    question: "Is the 20 TB bandwidth limit reset every month?",
    answer:
      "Yes, your high-capacity bandwidth pool resets automatically on your monthly billing cycle date, giving you sufficient space for heavy traffic.",
  },
  {
    question:
      "How does Nest Nepal protect my virtual server data from threats? ",
    answer:
      "Our established network operates under strict data security protocols and lets you configure custom firewall rules for max safety.",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
