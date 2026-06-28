import FAQ from "@/components/reusables/FAQ";

const menuItem = [
  {
    question:
      "Which specific Python frameworks does Nest Nepal support?",
    answer:
      "Our advanced cloud servers fully support your Python deployments using popular frameworks like Django, Flask, FastAPI, or custom scripts.	",
  },
  {
    question:
      "Does the service include free site migration?",
    answer:
      "Yes, our specialized technical support team will transfer your existing Python files and databases over to our system with zero downtime.",
  },
  {
    question:
      "Can I select my preferred Python version inside the dashboard?",
    answer:
      "Yes, you can easily pick and manage your required Python software versions directly from your cPanel control panel settings at any time.",
  },
  {
    question:
      "How does Nest Nepal protect my Python databases from data loss?",
    answer:
      "We run automated routine backups of your entire server ecosystem, allowing you to restore your critical files and databases when needed.",
  },
  {
    question:
      "Can I upgrade my server RAM and CPU allocations later?",
    answer:
      "Yes, our on-demand system allows you to upgrade your memory, processing cores, and storage space instantly as your business grows larger",
  },
];

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
