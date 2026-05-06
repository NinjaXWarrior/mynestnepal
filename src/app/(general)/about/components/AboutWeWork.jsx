import HowWeWork from '@/components/reusables/HowWeWork'
import React from 'react'

const AboutWeWork = () => {
    const stepsList = [
      {
        icon: "/images/about/num1.png",
        title: "Provide Reliable Domains",
        description:
          "We make domain registration in Nepal simple, fast, and secure. Whether you need a .np, .com, or global extension, we help you choose and secure the perfect domain for your business or project.",
      },
      {
        title: "Deliver Fast & Secure Hosting",
        icon: "/images/about/num2.png",
        description:
          "Our high-speed NVMe SSD hosting ensures your website runs smoothly with 99.99% uptime, reliable backups, and expert support whenever you need it.",
      },
      {
        title: "Support Your Growth",
        icon: "/images/about/num3.png",
        description:
          "We don’t just provide services, we guide you every step of the way. From choosing your domain to launching your website, our local team helps Nepali businesses build a strong online presence.",
      },
    ];
  return (
    <div>
      <HowWeWork
        tag={"How We Work"}
        title={"These aren’t just words on a wall"}
        content={
          "Start Your Website & Flourish Your Business Online with the Best Domain Registrar in Nepal"
        }
        list={stepsList}
      />
    </div>
  );
}

export default AboutWeWork