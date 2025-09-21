const menuItem = [
  {
    question: "What is eCommerce Hosting?",
    answer: `eCommerce hosting is web hosting built specifically for online stores. It gives you the scalability, security, and speed you need to create a shopping experience customers can trust. You get SSL certificates, secure payment processing, shopping cart functionality, inventory management, and fast loading times - basically everything needed to handle transactions safely and keep customers happy.`,
  },
  {
    question: "What features does Nest Nepal offer for e-commerce hosting?",
    answer: `Nest Nepal's eCommerce hosting gives you everything needed to run a successful online store in Nepal. Get free SSL certificates, DDoS protection, NVMe SSD storage, and dedicated LVE RAM for secure cPanel hosting. We also throw in load balancers, unlimited bandwidth, white labeled nameservers, and guarantee 100% uptime. Every plan comes with free website migration and priority support so your business keeps running smoothly.`,
  },
  {
    question: "How much does eCommerce hosting cost at Nest Nepal?",
    answer: `At Nest Nepal, our e-commerce hosting plans are designed to be affordable and scalable based on your business needs. Pricing starts at रू. 1,250 per month for the Basic Plan, which includes essential resources like 2GB LVE RAM, SSD storage, and unmetered bandwidth. For larger or more demanding websites, the Extreme Plan is available at रू. 4,000 per month, offering greater performance and advanced features. Every plan comes with free SSL, some solid professional support, and even website migration thrown in. That setup pretty much guarantees you're getting good value, no matter if your company's small or big, right here in Nepal.At Nest Nepal, our e-commerce hosting plans are designed to be affordable and scalable based on your business needs. Pricing starts at रू. 1,250 per month for the Basic Plan, which includes essential resources like 2GB LVE RAM, SSD storage, and unmetered bandwidth. For larger or more demanding websites, the Extreme Plan is available at रू. 4,000 per month, offering greater performance and advanced features. Every plan comes with free SSL, some solid professional support, and even website migration thrown in. That setup pretty much guarantees you're getting good value, no matter if your company's small or big, right here in Nepal.`,
  },
  {
    question: "Can I use my own domain name with eCommerce hosting?",
    answer: `Yes, connecting your existing domain or grabbing a new one through Nest Nepal is easy. Our eCommerce hosting keeps your store looking sharp and professional. Customers can easily spot it online too. We handle custom domain names just fine. And we guide you step by step through that DNS setup. You won't get tangled up in all the technical bits, you know.`,
  },
  {
    question: "How can I keep my eCommerce website and customer data secure? ",
    answer: `Security matters a lot at Nest Nepal. We make sure our eCommerce hosting includes free SSL encryption. It also has DDoS protection. And regular security updates are built right in. You know, for even more safety, it's smart to set up firewalls. Use strong passwords too. Turn on two-factor authentication. Oh and, keep your platform updated. Same goes for plugins. We handle automated backups. So yeah, if something messes up, you can get your data back pretty quick.`,
  },
  {
    question:
      "Does Nest Nepal offer migration support for e-commerce websites?",
    answer: `Yeah, we do handle those eCommerce website migrations for free. Our tech folks take over the entire process. They move files, databases, all the settings, everything you need. And there's basically no downtime at all. You could be switching from shared hosting or a VPS, or even some other provider. We'll get your store running smooth on our setup. No real issues along the way.`,
  },
  {
    question:
      "Is it possible to modify the nameservers for my e-commerce website at Nest Nepal?",
    answer: `Yeah, you can switch your nameservers whenever you want. We're hosting your eCommerce site, so that flexibility is there. You know, it lets you tweak your domain just the way you like it. That way, you keep control over your online store setup. Everything integrates nice and smooth, basically. No big issues with that at all.`,
  },
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
