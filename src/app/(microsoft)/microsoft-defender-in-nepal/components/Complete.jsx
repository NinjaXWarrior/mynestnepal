import AccordionSection from '@/components/reusables/ReusableFAQ'
import React from 'react'

export default function ReusableFAQSection() {
  const tabsData = [
    {
      label: "Microsoft Defender FAQ",
      accordion: [
        {
          title: "Next‑Gen Antivirus Protection",
          content: "Block malware, ransomware, and spyware in real time with advanced threat detection that never sleeps.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: " Real‑Time Threat Detection",
          content: "Identify and stop cyber threats instantly using intelligent security systems that monitor your network 24/7.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: "Automated Response & Remediation",
          content: "Contain and remove threats automatically without waiting for manual action from your IT team.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: "Centralized Security Management",
          content: "Manage security policies, monitor alerts, and get unified reports from a single cloud dashboard.",
          image: "/revamp/defender/faq.webp",
        },
        
      ],
    },
  ]

  return (
    <div>
      <AccordionSection
        badge="Business Security"
        title=" Complete Business Security with Nest Nepal"
        description="Everything you need to know about protecting your business with Microsoft Defender in Nepal"
        tabsData={tabsData}
        activeBarColor="#00A4EF"
        textColor="text-black"
        badgeClassName='bg-gradient-to-r from-[#0078D41F] to-[#BD75FD1F]'
        imageBg={"bg-transparent!"}
        tabelBorder={" divide-[#BDC5D2]! "}
      />
    </div>
  )
}
