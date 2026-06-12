import FAQ from "@/components/reusables/FAQ";
import React from "react";

const menuItems = [
  {
    question: "Is NordVPN legal to use in Nepal?",
    answer: "Yes, NordVPN is completely legal to use in Nepal. It is a privacy tool that encrypts your internet connection and protects your personal data. Many Nepali businesses, remote workers, and individuals use NordVPN daily for secure browsing and accessing global content."
  },
  {
    question: "Why should I buy NordVPN from Nest Nepal instead of directly from NordVPN?",
    answer: "When you buy from Nest Nepal, you get local support in Nepali time zone, assistance with setup and configuration, and help troubleshooting any issues."
  },
  {
    question: "Which devices can I use NordVPN on?",
    answer: "One NordVPN account covers up to 10 devices simultaneously. You can use it on Windows, Mac, Android, iOS, Linux, and even install it directly on your router to protect every device connected to your home or office network."
  },
  {
    question: "Will NordVPN slow down my internet speed?",
    answer: "NordVPN is consistently ranked as one of the fastest VPNs in the world. With its NordLynx protocol (based on WireGuard), you get strong encryption with minimal speed loss. In most cases, you will not notice any difference in your browsing or streaming experience."
  },
  {
    question: "What is Threat Protection Pro and why do I need it?",
    answer: "Threat Protection Pro is NordVPN's built-in security suite that blocks malware, phishing sites, intrusive ads, and hidden trackers even when you are not connected to the VPN. It acts like an extra layer of security for your device, protecting you from accidental clicks on malicious links and infected downloads."
  }
];

function FAQS() {
  return <FAQ menuItem={menuItems} />;
}

export default FAQS;