const menuItem = [
  {
    question: "What is Microsoft LSTC 2024?",
    answer: `Microsoft Office LTSC, or Long-Term Servicing Channel, is a one-time purchase version of Office that was recently updated in 2024. It is designed for businesses and professionals who need offline, stable, and secure productivity tools without ongoing feature updates or cloud dependency.`,
  },
  {
    question: "Does Microsoft Office LTSC require an internet connection?",
    answer: `Office LTSC doesn't require an internet connection as it is designed for offline use. However, you may need internet access for activation and security updates.`,
  },
  {
    question: "How is Microsoft LSTC different from Microsoft 365?",
    answer: `Microsoft 365 requires a monthly or annual subscription, but users just need to pay once for Office LTSC. This gives you lifetime access to essential Office apps like Word, Excel, and PowerPoint, without frequent updates.`,
  },
  {
    question: "Is Microsoft LSTC fit for my business?",
    answer: `You can use Microsoft LSTC if your business requires a stable, long-term, secure office solution. Freelancers and professionals looking for a one-time payment are highly suggested to use LSTC. It can also be used by governments and enterprises that prefer offline work modules.`,
  },
  {
    question: "Where can I buy Microsoft Office LTSC in Nepal?",
    answer: `You can buy a genuine Microsoft Office LTSC license from Nest Nepal at competitive prices, with local support for installation and activation.`,
  },
  {
    question: "What Office apps are included in Office LTSC?",
    answer: `Office LSTC includes all the classic Microsoft Office applications: Word, Excel, PowerPoint, Outlook, & OneNote.`,
  },
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
