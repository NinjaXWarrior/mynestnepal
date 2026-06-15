import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoom FAQ",
    accordion: [
      {
        title: "Virtual Events & Webinar Management",
        content:
          "Host large webinars and online events with simple user registration, live interactive tools, and recorded sessions you can share later.",
        image: "/revamp/zoom/zoomm.png",
      },
      {
        title: "Digital Training & Learning",
        content:
          "Train your employees and host online workshops easily using interactive video classrooms, small breakout rooms, and saveable cloud video lessons.",
        image: "/revamp/zoom/zoomm.png",
      },
      {
        title: "Centralized Team Collaboration ",
        content:
          "Connect your entire company under one system with integrated messages, quick video calls, and safe file sharing across departments.",
        image: "/revamp/zoom/zoomm.png",
      },
      {
        title: "Hybrid Work & Communication Tools",
        content:
          "Help your remote and office staff work together smoothly with secure, easy-to-use call and meeting tools accessible from any device.",
        image: "/revamp/zoom/zoomm.png",
      },
     
    ]
  },
];

export default function FeatureFAQ() {
  return (
    <div className="">

    <AccordionSection
      badge="Solutions"
      title="Zoom Solutions for Modern Businesses"
      description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
      tabsData={tabsData}
      background={{
        type: "gradient",
        value:
        "linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 95.13%, #00031D 277.14%), #F4FAFD",
      }}
      activeBarColor="#0078D4"
      className="my-10 rounded-[30px] "
      textColor="text-white!"
      imageBg={"bg-transparent"}
      minHeight="min-h-50"
      />
      </div>
  );
}
