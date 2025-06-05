const menuItem = [
  {
    question: "What is Reseller Hosting?",
    answer: `Reseller hosting allows individuals or businesses to start their own web hosting company by purchasing server space from a hosting provider and reselling it under their brand. With this model, you can create and manage multiple hosting accounts, offer custom packages, set your pricing, and run a fully branded hosting business—without managing hardware or servers. It’s a perfect solution for web developers, agencies, and entrepreneurs looking to generate recurring revenue.`,
  },
  {
    question: "Can I brand the hosting services under my own name?",
    answer: `Absolutely. Nest Nepal’s reseller hosting is fully white-labeled, allowing you to brand everything under your business name. Customize the control panel, add your logo and domain, and create hosting plans tailored to your clients. This way, you build brand identity, deliver a seamless customer experience, and grow your hosting business with confidence.`,
  },
  {
    question: "What kind of performance can my clients expect?",
    answer: `Your clients will benefit from high-performance hosting powered by advanced caching, SSD storage, and optimized servers. Nest Nepal ensures fast website load times, reliable uptime, and a smooth user experience, even during high traffic periods. Our infrastructure is designed to keep your clients happy and your hosting business competitive.`,
  },
  {
    question:
      "Why does my website show HTTP instead of HTTPS, and how do I fix it?",
    answer: `If your website displays as HTTP, it means it lacks SSL security. You’ll need to install an SSL certificate, whether free or premium, available through Nest Nepal. Once installed, configure your server or CMS to redirect HTTP traffic to HTTPS. This not only protects user data but also boosts trust and SEO performance.`,
  },
  {
    question: "Can I change my billing cycle after purchase?",
    answer: `Yes, you can. If you selected an annual billing cycle but wish to switch to a monthly, quarterly, or tri-annual plan, just contact our customer support team. Open a ticket or reach out via live chat, email, or phone; we’ll guide you through the process and ensure a smooth transition.`,
  },
  {
    question: "Are there any hidden charges with Nest Nepal?",
    answer:
      "No hidden fees guaranteed. As a VAT-registered company, we only apply the mandatory 13% VAT. That’s it. Transparency is one of the reasons why Nest Nepal is trusted as the best web hosting company in Nepal.",
  },
  {
    question: "What type of control panel is included?",
    answer:
      "We provide the industry-leading cPanel control panel, included for free with every reseller hosting plan. It’s feature-rich, intuitive, and makes managing websites, emails, databases, and more extremely easy for you and your clients.",
  },
  {
    question: "What is the Entry Process (EP) in hosting?",
    answer: `Entry Process (EP) refers to the number of simultaneous processes a hosting account can handle. When a visitor loads your site or runs a script, it uses one EP. If your EP limit is reached, new requests may be temporarily delayed. Choosing a plan with the right EP allocation ensures smooth performance even during peak traffic.`,
  },
  {
    question: "Do you provide daily backups for reseller accounts?",
    answer: `Yes, we do. Nest Nepal offers automated daily backups for all reseller hosting plans. Your website files, emails, and databases are backed up securely and can be restored anytime in case of accidental loss or emergencies, giving you and your clients peace of mind.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
