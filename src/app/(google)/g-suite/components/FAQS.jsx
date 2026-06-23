const menuItem = [
  {
    question:
      "What is the starting price for Google Workspace through Nest Nepal?",
    answer: ` Our Google Workspace plans start at just Rs. 599 per month for the Business Starter package, offering an affordable path to premium business communication tools. `,
  },
  {
    question: "What collaboration tools are included across all Workspace packages? ",
    answer:
      "Every plan includes the complete productivity suite: Google Docs, Sheets, Slides, Chat, and Calendar, enabling your team to edit and share files instantly from any device. ",
  },
  {
    question:
      "Is the platform compatible with local email clients? ",
    answer:
      "Yes. Our Google Workspace setups sync smoothly with popular email clients like Microsoft Outlook and Apple Mail for seamless local business communication.  ",
  },
  {
    question:
      "Can clients transfer an existing Workspace account to Nest Nepal? ",
    answer:
      "Yes. Our technical team seamlessly transitions your account to our reseller platform, ensuring uninterrupted email services with zero loss of your cloud data ",
  },
  {
    question: "Do our Google Workspace plans automatically include free domain registration? ",
    answer:
      "No, domains are not included. You can easily purchase a custom domain through us or simply point your existing domain to our Workspace servers. ",
  },
  {
    question: "What is the maximum participant limit for video meetings on our platform? ",
    answer:
      "Meeting limits vary by plan: Business Starter supports up to 100 participants, Business Standard allows 150 participants and includes recording, Business Plus allows up to 500 users, and Enterprise supports 500 - 1,000 participants. ",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
