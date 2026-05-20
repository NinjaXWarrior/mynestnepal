import Accordion from "@/components/reusables/Accordion";
import React from "react";

const nodeAccordionContent = {
  badge: {
    label: "Node.js Hosting",
    className: "bg-[#EBFFEF] text-[#04892E]",
  },
  heading: "Feature-Rich and Advanced Node.js Hosting Capabilities",
  subheading:
    "Deploy powerful Node.js applications with blazing speed, enterprise-grade security, and zero configuration headaches.",
  image: {
    srcDesktop: "/images/optimized/nodejs/node_desktop.webp",
    srcMobile: "/images/optimized/nodejs/node_mobile.webp",
    alt: "Node.js logo",
    mobileAlt: "Node.js logo mobile",
  },

  faqs: [
    {
      title: "Node.js-Optimized Performance",
      content:
        "Fine-tuned servers for Node.js workloads — faster event loops, lower latency, and optimized memory out of the box.",
    },
    {
      title: "Auto-Scalable Resources",
      content:
        "CPU and RAM scale automatically in real time, so your app stays responsive no matter the traffic.",
    },
    {
      title: "Enhanced Security for APIs",
      content:
        "Built-in DDoS protection, SSL, and API-focused firewall rules to keep your endpoints safe around the clock.",
    },
    {
      title: "24/7 Developer Support",
      content:
        "Node.js-savvy engineers on standby anytime — from deployment issues to performance tuning.",
    },
    {
      title: "Easy App Deployment & Management",
      content:
        "Git-based deploys, one-click rollbacks, and a clean dashboard — go live in seconds, no DevOps required.",
    },
  ],
};

const NodeAccordion = () => {
  return (
    <div>
      <Accordion {...nodeAccordionContent} />
    </div>
  );
};

export default NodeAccordion;
