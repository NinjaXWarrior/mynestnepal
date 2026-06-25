import React from 'react'
import NewTailoredSolutions from '@/components/home/NewTailoredSolutions'

const defaultFeatures = [
  {
    title: "Site Migration for Free",
    description:
      "Are you considering moving your current Node.js site over here? Don’t worry, we’ll do that for you with no downtime at all.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Payment Options for Locals",
    description:
      "Use eSewa, Khalti, Fonepay, or transfer directly from your bank in NPR to pay for your Node.js hosting. You don’t need to pay any foreign fees or worry about hitting credit card limits.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "14-Day Money Back Guarantee",
    description:
      "We promise to offer you a complete refund within 14 days in case we can’t provide a specific feature that you request.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "On-Demand Resource Scaling",
    description:
      "Need more CPU, RAM, or storage? Scale up instantly with a few clicks. No downtime, no migration, no stress.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Automated Daily Backups",
    description:
      "We back up your Node.js applications and databases every day but weekly on starter pack. One click is all it takes to restore anything you need",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "24/7 Local Support",
    description:
      "Our team is available for 24/7 local support. Whether you need help with deployment or debugging, we are always here to help.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
];

const NewTailored = () => {
  return (
    <div>
      <NewTailoredSolutions 
       features = {defaultFeatures}
  heading = "Why Choose Nest Nepal for Node.js Hosting?"
  subheading = "Trusted by 20,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions."

  // Layout & style overrides
  sectionClassName = " bg-linear-to-b from-[#F8F9FA] to-white"
  gridClassName = ""
  cardClassName = ""
  imageWrapperClassName = ""
  imageClassName = ""
      />
    </div>
  )
}

export default NewTailored
