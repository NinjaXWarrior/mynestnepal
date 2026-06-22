const menuItem = [
  {
    question: "How do I sign up to become an affiliate?",
    answer:
      "Signing up is completely free. Just visit the Affiliates page, create your account, and you’ll instantly receive a unique referral link to start promoting Nest Nepal.",
  },
  {
    question: "What commission will I earn per referral?",
    answer:
      "You earn a flat 10% commission on every hosting sale made through your link, which can amount to up to रु.7,250 for each qualified signup.",
  },
  {
    question: "How long does the referral tracking last?",
    answer:
      "Nest Nepal uses a 90-day tracking cookie with last‑click attribution, so you’ll get credit for any conversion that happens within three months of the initial click.",
  },
  {
    question: "When are my commissions released?",
    answer:
      "Earned commissions enter a 14‑day maturation period after the customer’s signup, after which your balance becomes payable.",
  },
  {
    question: "What payment methods are supported?",
    answer: `Payouts can be made to your preferred eSewa, Khalti, IMEPay wallet, or directly to any bank account of your choice.`,
  },
  {
    question: "Where can I find promo materials and templates?",
    answer: `Once you join, you’ll receive a welcome email containing all the ready-made templates and banners. You can also access them anytime via the “Resources” section on your affiliate dashboard.`,
  },
  {
    question: `Is there any limit to how much I can earn?`,
    answer: `There’s no cap- earnings are unlimited, so the more you refer, the more you can make.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS({containerClass}) {
  return <FAQ containerClass={"lg:py-0! pt-0 pb-12 sm:pb-16! "} menuItem={menuItem} />;
}

export default FAQS;
