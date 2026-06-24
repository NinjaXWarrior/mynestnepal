import React from 'react'
import NewTailoredSolutions from '@/components/home/NewTailoredSolutions'

const defaultFeatures = [
  {
    title: "Free Website Migration",
    description:
      "Moving your website from another hosting provider? Our team will handle the migration process with minimal downtime and no unnecessary complications.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Convenient Local Payments",
    description:
      "Pay for hosting using eSewa, Khalti, Fonepay, or direct bank transfer in NPR without the need for international payment methods.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "14-Day Money Back Guarantee",
    description:
      "Purchase with confidence knowing you can request a refund within 14 days if the service does not meet your expectations.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "Flexible Upgrade Options",
    description:
      "As your website grows, upgrade your hosting resources quickly and easily without migrating to a different platform.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Daily Backup Protection",
    description:
      "Your website data remains protected through regular backup schedules, providing peace of mind and business continuity.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: " 24/7 Local Support",
    description:
      "Get assistance whenever you need it from a responsive support team that understands the needs of businesses and website owners in Nepal.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
];

const NewTailored = () => {
  return (
    <div>
      <NewTailoredSolutions 
       features = {defaultFeatures}
  heading = "Why Choose Nest Nepal for Web Hosting Services?"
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
