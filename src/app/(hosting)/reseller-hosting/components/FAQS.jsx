const menuItem = [
  {
    question: "What is Reseller Hosting?",
    answer: `Reseller hosting lets you start your own web hosting business without buying expensive servers or dealing with hardware headaches. You buy hosting space from us, then sell it under your own brand name. Create custom packages, set your own prices, manage client accounts, and run everything like it's your hosting company. Perfect for web developers, digital agencies, or anyone who wants to make steady recurring income without the technical nightmare of running actual servers.`,
  },
  {
    question: "Can I brand the hosting services under my own name?",
    answer: `Absolutely. The reseller hosting we offer is fully white-labeled. Everything looks like it's coming straight from your company, you know. Throw your logo on there for the control panel. Use your own domain name, set up hosting packages that actually fit what your clients need. Build your brand without anyone catching on that we're the ones backing it up. Your customers get a smooth experience, and you get to grow your hosting business your way.`,
  },
  {
    question: "What kind of performance can my clients expect?",
    answer: `Your clients get hosting that actually performs - advanced caching, SSD storage, and servers that don't buckle under pressure. We make sure websites load fast, stay online when it matters, and handle traffic spikes without breaking a sweat. Your clients stay happy, which keeps your hosting business looking good and competitive.`,
  },
  {
    question:
      "Why does my website show HTTP instead of HTTPS, and how do I fix it?",
    answer: `If your website displays as HTTP, it means it lacks SSL security. You’ll need to install an SSL certificate, whether free or premium, available through Nest Nepal. Once installed, configure your server or CMS to redirect HTTP traffic to HTTPS. This not only protects user data but also boosts trust and SEO performance.`,
  },
  {
    question: "Can I change my billing cycle after purchase?",
    answer: `Billing cycle changes work anytime honestly. You could start yearly then decide monthly or whatever works better later on basically just message support, somehow open a ticket maybe or use chat email phone whatever’s easiest you know they’ll fix it quick no problem we handle these requests daily really transitions happen without messing anything up in your account settings at all.`,
  },
  {
    question: "Are there any hidden charges with Nest Nepal?",
    answer:
      "No hidden fees guaranteed. As a VAT-registered company, we only apply the mandatory 13% VAT. That’s it. Transparency is one of the reasons why Nest Nepal is trusted as the best web hosting company in Nepal.",
  },
  {
    question: "What type of control panel is included?",
    answer:
      "We include cPanel with every reseller hosting plan - no extra cost. It's the industry standard that most people already know how to use, packed with features, and makes managing websites, emails, databases, and everything else pretty straightforward for both you and your clients.",
  },
  {
    question: "What is the Entry Process (EP) in hosting?",
    answer: `Entry Process (EP) refers to the number of simultaneous processes a hosting account can handle. When a visitor loads your site or runs a script, it uses one EP. If your EP limit is reached, new requests may be temporarily delayed. Choosing a plan with the right EP allocation ensures smooth performance even during peak traffic.`,
  },
  {
    question: "Do you provide daily backups for reseller accounts?",
    answer: `Yeah, daily backups run automatically across all reseller hosting setups. We grab website files, emails, databases. All of it gets copied to secure storage every 24 hours anyway. If there's accidental deletions or system hiccups, recovery happens fast. You and your clients won't be stuck scrambling when things go south, you know how it is with tech stuff sometimes. Restores take minutes usually.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
