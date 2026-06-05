import AccordionSection from '@/components/reusables/ReusableFAQ'
import React from 'react'

export default function ReusableFAQSection() {
  const faqData = [
    {
      question: "What is Microsoft Office LTSC?",
      answer: "Microsoft Office LTSC (Long-Term Servicing Channel) is a version of Office designed for organizations that need a stable, long-term solution without frequent feature updates. It includes core applications like Word, Excel, PowerPoint, and Outlook."
    },
    {
      question: "How is Office LTSC different from Microsoft 365?",
      answer: "Office LTSC is a one-time purchase with no subscription fees, providing a perpetual license. Unlike Microsoft 365, it doesn't receive monthly feature updates but gets security updates for its support lifecycle."
    },
    {
      question: "What applications are included in Office LTSC?",
      answer: "Office LTSC typically includes Word, Excel, PowerPoint, Outlook, OneNote, Publisher (Windows only), and Access (Windows only). The exact applications may vary depending on the edition you choose."
    },
    {
      question: "How long is Office LTSC supported?",
      answer: "Microsoft Office LTSC receives 5 years of mainstream support from its release date, including security updates and bug fixes. Extended support may be available depending on the version."
    },
    {
      question: "Can I upgrade from an older Office version to LTSC?",
      answer: "Yes, you can upgrade from previous versions of Office to Office LTSC. However, you'll need to purchase a new license as LTSC is a separate product from subscription-based Office 365 or Microsoft 365."
    },
    {
      question: "Do I need an internet connection to use Office LTSC?",
      answer: "While Office LTSC can be installed and used offline, you'll need an internet connection for the initial activation and to receive security updates. Some features may also require internet connectivity."
    }
  ]

  return (
    <div>
      <AccordionSection
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about Microsoft Office LTSC"
        data={faqData}
      />
    </div>
  )
}
