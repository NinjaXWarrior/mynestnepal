import React from 'react'
import NewTailoredSolutions from '@/components/home/NewTailoredSolutions'

const defaultFeatures = [
  {
    title: "Free Site Migration",
    description:
      " We migrate your existing WordPress site to Nest Nepal from your current host free of cost. Zero Downtime. No loss of data Our team does all of that.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "We migrate your existing WordPress site to Nest Nepal from your current host free of cost. Zero Downtime. No loss of data Our team does all of that.",
  },
  {
    title: " Local Payment in NPR",
    description:
      "Pay for your WordPress hosting in NPR using eSewa, Khalti, ConnectIPS, or bank transfer. No foreign exchange fees. No dollar card limitation",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "",
  },
  {
    title: "14-Day Money Back Guarantee",
    description:
      "If we are unable to deliver a requested hosting feature within the first 14 days, you can request a refund. Your satisfaction always comes first.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "On-Demand Resource Scaling",
    description:
      "As your website attracts more visitors and content grows, easily upgrade your hosting resources whenever required. Expand your storage, bandwidth, and capacity without complicated migrations",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Automated Backups",
    description:
      "Your website data is automatically backed up on a regular basis, so you always have a secure copy when you need it. Restore your WordPress site quickly and continue with peace of mind.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: " 24/7 Local Support",
    description:
      "Get expert assistance whenever you need it from our local support team. We’re available 24/7 to help you resolve issues quickly and efficiently.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
];

const NewTailored = () => {
  return (
    <div>
      <NewTailoredSolutions 
       features = {defaultFeatures}
  heading = "Why Choose Nest Nepal for WordPress Hosting?"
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
