const menuItem = [
  {
    question: "What makes Nest Nepal's web hosting services stand out?",
    answer: `Nest Nepal's web hosting services stand out due to our commitment to reliability, security, innovation, and exceptional customer support.`,
  },
  {
    question:
      "Who are the key individuals behind Nest Nepal's hosting solutions?",
    answer: `The key individuals behind Nest Nepal are experienced professionals in the field of web hosting, including industry experts and dedicated technical staff. Also you can meet our talented team members on our team page of the website.`,
  },
  {
    question: "Can you provide insights into Nest Nepal's company values?",
    answer: `Nest Nepal's company values revolve around integrity, transparency, customer satisfaction, innovation, and continuous improvement to provide the best possible hosting experience.`,
  },
  {
    question:
      "How does Nest Nepal ensure reliability and security for its clients?",
    answer: `Nest Nepal ensures reliability and security through robust infrastructure, regular maintenance, proactive security measures, and adherence to industry best practices.`,
  },
  {
    question: "What sets Nest Nepal apart from other web hosting providers?",
    answer: `Nest Nepal sets itself apart by offering cutting-edge hosting services and technology, personalized customer support, transparent pricing, and a strong commitment to exceeding customer expectations.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
