const menuItem = [
  {
    "question": "What is NordVPN and why do I need it?",
    "answer": "NordVPN is a premium VPN solution that encrypts your internet connection, protects your online privacy, and helps secure your data from cyber threats, tracking, and unsafe networks."
  },
  {
    "question": "Can I purchase NordVPN in Nepal through Nest Nepal?",
    "answer": "Yes. Nest Nepal provides genuine NordVPN subscriptions in Nepal along with local assistance for purchasing, setup, and account management."
  },
  {
    "question": "How many devices can I use NordVPN on?",
    "answer": "NordVPN allows you to protect multiple devices, including Windows, macOS, Android, and iOS devices under a single account, making it suitable for personal and business use."
  },
  {
    "question": "Does NordVPN protect against malware and phishing attacks?",
    "answer": "Yes. NordVPN includes advanced security features that help block malicious websites, phishing attempts, malware, and intrusive online trackers."
  },
  {
    "question": "Is NordVPN suitable for businesses and remote teams?",
    "answer": "Yes. NordVPN helps businesses secure remote connections, protect sensitive data, and maintain private communication across distributed teams."
  },
  {
    "question": "Why buy NordVPN from Nest Nepal instead of purchasing directly?",
    "answer": "Purchasing through Nest Nepal gives you the advantage of local support, expert guidance, assistance with setup, and hassle-free subscription management in Nepal."
  }
]

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
