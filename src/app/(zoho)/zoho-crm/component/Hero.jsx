"use client";

import "@/components/css/main.css";
import ReusableHero from "@/components/ReusableHero";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-crm");

  // Data mapped from the previous Hero implementation
  const heroProps = {
    badge: { show: true, text: "Zoho CRM in Nepal", className: "bg-[#C1DAFE] px-3 py-2 rounded-full" },
    h1: (
      <>
        Transform Your Business With <span className="zoho-crm-text-gradient">Zoho CRM</span> Solutions
      </>
    ),
    description:
      "Take control with Zoho CRM and Nest Nepal: track performance, automate tasks, engage customers, and make data-driven decisions effortlessly.",
    features: [
      "Easy Setup & Customization",
      "Multi Channel Communication",
      "Seamless Integration",
      "Private and Secured",
    ],
    pricing: { show: false },
    primaryBtn: {
      show: true,
      text: "Check Plans",
      href: "#plans",
      ariaLabel: "Navigate to plans section",
      className: "bg-linear-to-r from-[#1F43ED] to-[#4969FF] text-white",
    },
    // We'll render the modal when this button is clicked by intercepting clicks
    secondaryBtn: {
      show: true,
      text: "Get a quotation",
      href: "#",
      ariaLabel: "Open quotation modal",
      className: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 rounded-lg  transition-all duration-200",
    },
    image: {
      show: true,
      showClass: "hidden xl:flex",
      src: "/images/optimized/zohocrm/hero.png",
      alt: "hero image",
      width: 1200,
      height: 1200,
      imgClassName: "object-cover  ",
    },
  };

  // Intercept clicks on the secondary button (href="#") inside the ReusableHero
  function onHeroClick(e) {
    const a = e.target.closest && e.target.closest("a[aria-label=\"Open quotation modal\"]");
    if (a) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  }

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="container my-3" onClick={onHeroClick}>
        <ReusableHero {...heroProps} grids={6} leftSpan={2} rightSpan={4} />
      </div>
    </>
  );
}
