import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoom FAQ",
    accordion: [
      {
        title: "Whiteboard",
        content:
          "Collaborate on a secure, infinite digital canvas. Brainstorm, draw, and share ideas easily using our custom shapes, templates, and sticky notes to design workflows and track our project timelines now.",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "AI Productivity Suite",
        content:
          "Summarize long meeting recordings, automatically generate follow-up task items, and draft chat responses instantly with your built-in AI assistant to optimize workflows across daily office operations.",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "Scheduler",
        content:
          "Book online sessions, coordinate time zones, and send automatic invite links through a smart, unified calendar that syncs with your team schedules to prevent back-and-forth email scheduling very easily.",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "Language Interpretation",
        content:
          "Provide real-time translation during active meetings to remove difficult language barriers, improve collaboration, and connect different global teams so everyone can work together without any barriers.",
        image: "/revamp/zoom/faq-image.png",
      },

    ]
  },
];

export default function FeatureFAQ() {
  return (
    <div className="bg-linear-to-b py-4  from-[#F8F9FA] to-transparent ">

      <AccordionSection
        badge="Core Features"
        title="Essential Zoom Features for Smarter Teamwork"
        description=""
        tabsData={tabsData}
        background={{
          type: "gradient",
          value:
            "linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 95.13%, #00031D 277.14%), #F4FAFD",
        }}
        activeBarColor="#FFFFFF"
        className="my-0 rounded-[30px] "
        textColor="text-white!"
      />

    </div>
  );
}
