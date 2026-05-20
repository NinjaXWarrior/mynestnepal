import CustomCarousel from "@/components/reusables/CustomCarousel";
import React from "react";

const WorkSpaceCarousel = () => {
  const GoogleWorkspaceWord = () => (
    <span className="">
      <span className="px-">
        <span className="g">G</span>
        <span className="o">o</span>
        <span className="o2">o</span>
        <span className="g">g</span>
        <span className="l">l</span>
        <span className="e">e</span>
      </span>
      <span className="workspace pl-2">Workspace</span>
    </span>
  );
  const slides = [
    {
      id: 1,
      heading: "Seamless Communication",
      body: "Stay connected with professional Gmail, Google Meet video conferencing, and Google Chat for instant business messaging in Nepal.",
      cta: "View Plans",
      image: "/images/optimized/g-suite/icon.png",
      ctaHref: "#",
    },
    {
      id: 2,
      heading: "Real-Time Collaboration",
      body: "Work together on Google Docs, Sheets, and Slides simultaneously without version issues, enabling efficient team collaboration for businesses in Nepal.",
      cta: "View Plans",
      image: "/images/optimized/g-suite/icon1.png",
      ctaHref: "#",
    },
    {
      id: 3,
      heading: "Secure Cloud Storage",
      body: "Store, access, and share files safely with Google Drive, featuring advanced security and admin controls for Nepali businesses.",
      cta: "View Plans",
      image: "/images/optimized/g-suite/icon2.png",
      ctaHref: "#",
    },
    {
      id: 4,
      heading: "Smart Productivity Tools",
      body: (
        <>
          Leverage AI-powered features, automation, and integrations in{" "}
          Google Workspace to streamline workflows, save time, and boost
          business productivity in Nepal.
        </>
      ),
      cta: "View Plans",
      image: "/images/optimized/g-suite/icon3.png",
      ctaHref: "#",
    },
  ];
  return (
    <div>
      <CustomCarousel
        title={
          <div className="g-suite-gradient">
            Google Workspace for Smarter Collaboration
          </div>
        }
        content={
          <>
            Boost productivity with Google Workspace in Nepal - a powerful
            cloud-based suite designed for seamless teamwork, business
            communication, and secure collaboration.
          </>
        }
        gradient={
          "linear-gradient(90deg, #226DB4 0%, #F9B21D 40%, #1EB059 70%, #F2253B 100%)"
        }
        slides={slides}
      />
    </div>
  );
};

export default WorkSpaceCarousel;
