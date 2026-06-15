import AccordionSection from '@/components/reusables/ReusableFAQ'
import React from 'react'

export default function ReusableFAQSection() {
  const tabsData = [
    {
      label: "Microsoft Defender FAQ",
      accordion: [
        {
          title: "What is Microsoft Defender for Business?",
          content: "Microsoft Defender for Business is a comprehensive cybersecurity solution designed specifically for small and medium-sized businesses. It provides enterprise-grade protection including endpoint security, threat detection, automated investigation, and remediation capabilities to safeguard your devices and data.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: "How does Microsoft Defender protect my business?",
          content: "Microsoft Defender protects your business through multiple layers of security: real-time threat detection, advanced anti-malware protection, ransomware protection, firewall and network security, email and web protection, and automated threat response. It continuously monitors your systems 24/7 to identify and neutralize threats before they can cause damage.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: "What devices can Microsoft Defender protect?",
          content: "Microsoft Defender for Business protects Windows 10/11, macOS, iOS, and Android devices. It provides centralized management and security across all your endpoints, whether they're desktop computers, laptops, tablets, or mobile phones. This ensures consistent protection regardless of where your team works.",
          image: "/revamp/defender/faq.webp",
        },
        {
          title: "Is Microsoft Defender suitable for businesses in Nepal?",
          content: "Yes! Microsoft Defender is perfect for businesses in Nepal. Nest Nepal is an authorized Microsoft partner providing local support, competitive pricing in NPR, and expert assistance for setup and management. We understand the unique cybersecurity challenges faced by Nepali businesses and provide tailored solutions with local language support.",
          image: "/revamp/defender/faq.webp",
        },
        
      ],
    },
  ]

  return (
    <div>
      <AccordionSection
        badge="Solutions"
        title="Find solutions for  your ideas"
        description="Everything you need to know about protecting your business with Microsoft Defender in Nepal"
        tabsData={tabsData}
        activeBarColor="#00A4EF"
        textColor="text-black"
        badgeClassName='bg-gradient-to-r from-[#0078D41F] to-[#BD75FD1F]'
        imageBg={"bg-transparent!"}
      />
    </div>
  )
}
