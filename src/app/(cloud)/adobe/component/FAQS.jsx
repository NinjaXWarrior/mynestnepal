const menuItem = [
  {
    question: "Where can I buy genuine Adobe products in Nepal?",
    answer: `You can buy 100% authentic Adobe software in Nepal from Nest Nepal, an authorized reseller offering Acrobat Premiere, Photoshop, Creative Cloud, Illustrator, and Indesign with genuine licensing and local support.`,
  },
  {
    question: "What is the price of Adobe Creative Cloud in Nepal?",
    answer: `The price of Adobe Creative Cloud in Nepal varies depending on the specific applications you need which is available in different plans.`,
  },
  {
    question: "Do you provide a lifetime license for Adobe software in Nepal?",
    answer: `Adobe primarily offers subscription-based plans, but some versions like Adobe Acrobat Pro and specific enterprise solutions may have one-time purchase options. Contact Nest Nepal to check available licensing options.`,
  },
  // {
  //   question:
  //     "Can I get a discount on Adobe software in Nepal?",
  //   answer: `Yes, Nest Nepal frequently offers discounts and special deals on Adobe products for businesses, students, and professionals in Nepal. Visit our website or contact us for current offers.`,
  // },
  {
    question:
      "How do I activate Adobe products after purchase?",
    answer: `Once you purchase Adobe software from Nest Nepal, you will receive an official license key and activation instructions. We also provide free installation support if needed.`,
  },
  // {
  //   question:
  //     "Is Adobe Creative Cloud available for students in Nepal?",
  //   answer: `Yes, Adobe offers special student pricing for Creative Cloud. If you are a student or educator in Nepal, contact Nest Nepal to check eligibility and get the best deal on Adobe software.`,
  // },
  {
    question:
      "Do I need an internet connection to use Adobe software?",
    answer: `Most Adobe applications require internet access for activation and updates, but once installed, many apps like Photoshop and Premiere Pro can be used offline.`,
  },
  {
    question:
      "Can I use Adobe products on multiple devices?",
    answer: `Yes, with an Adobe Creative Cloud subscription, you can install Photoshop, Illustrator, and other apps on multiple devices but can only use them on one device at a time.`,
  },
  {
    question:
      "Do you provide customer support for Adobe software in Nepal?",
    answer: `Absolutely! Nest Nepal offers expert customer support for all our Adobe products, including installation help, activation guidance, and troubleshooting assistance.`,
  },
  {
    question:
      "Why should I buy Adobe products from Nest Nepal?",
    answer: `Nest Nepal is a trusted adobe partner in Nepal. So, we offer 100% genuine Adobe licenses with affordable pricing and local discounts. We also offer local customer support with installation help. There's no need to worry about payment as we also provide safe and secure payment options.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
