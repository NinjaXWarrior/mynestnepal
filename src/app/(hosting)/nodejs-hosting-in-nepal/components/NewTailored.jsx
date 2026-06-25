import React from 'react'
import NewTailoredSolutions from '@/components/home/NewTailoredSolutions'

const defaultFeatures = [
  {
    title: "Site Migration for Free",
    description:
      "Our technical team will migrate your existing Node.js site and databases over to our system with absolutely zero business downtime.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Payment Options for Locals",
    description:
      "Easily pay for your Node.js hosting in NPR using local digital wallets like eSewa, Khalti, Fonepay, or direct bank transfers now",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "14-Day Money Back Guarantee",
    description:
      "We provide a full refund within 14 days if our platform fails to deliver any specific technical feature your Node.js application needs.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "On-Demand Resource Scaling",
    description:
      "Instantly scale up your server CPU cores, RAM allocations, and cloud storage capacity with a few simple clicks and zero downtime.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Automated Daily Backups",
    description:
      "We run automated routine backups of your Node.js files, with a standard weekly option included on our basic hosting packages today",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "24/7 Local Support",
    description:
      "Our experienced Nepal-based technical support team is continuously available via phone call, live chat, or ticket to help you debug.",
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
