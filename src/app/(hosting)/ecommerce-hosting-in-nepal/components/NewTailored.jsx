import React from 'react'
import NewTailoredSolutions from '@/components/home/NewTailoredSolutions'

const defaultFeatures = [
  {
    title: "Free Site Migration",
    description:
      "Our skilled engineers move your current websites, active databases, and email folders with zero operational downtime, making your transition to our platform completely effortless.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Local Payment Options ",
    description:
      "Pay securely in Nepalese Rupees using your preferred domestic digital channels like eSewa, Khalti, Fonepay, or straight from your bank account without any unexpected checkout hassle. ",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: " 14-Day Money-Back Guarantee ",
    description:
      "Claim a full refund within 14 days if we cannot fulfill any promised hosting feature or requirement, providing you with a completely risk-free agreement and total peace of mind. ",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "On-Demand Resource Scaling ",
    description:
      "Boost your allocated RAM, CPU power, and storage resources instantly whenever traffic spikes, keeping all of your hosted client websites running smoothly and quickly at all times.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Automated Daily Backups",
    description:
      "Protect all your web applications and databases with automated daily offsite backups, allowing you to recover entire accounts or separate files immediately from your dashboard.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "24/7 Local Support",
    description:
      "Receive reliable 24/7 assistance from qualified local hosting specialists via live chat, telephone, or support tickets to resolve technical issues fast and get professional advice.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
];

const NewTailored = () => {
  return (
    <div>
      <NewTailoredSolutions 
       features = {defaultFeatures}
  heading = "Why Choose Nest Nepal for eCommerce Hosting?"
  subheading = "Build and grow your online storefront using advanced features, local assistance, and fully adaptable hosting packages."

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
