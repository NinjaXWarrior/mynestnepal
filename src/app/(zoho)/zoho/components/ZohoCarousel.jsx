import StackedCarousel from "@/components/reusables/StackedCarousel";
import { FileSpreadsheet, FileText, Presentation } from "lucide-react";
import Image from "next/image";

export default function WorkspaceFeaturesPage() {
  return (
    <section className="bg-[#F5F5F7] space-y-16 relative overflow-hidden py-8 sm:py-12 lg:py-16">
      <div className="container relative z-50 px-4 sm:px-6 lg:px-8 mx-auto">
        {/* 1. WRITER CAROUSEL */}
        <StackedCarousel
          title="Zoho Writer"
          subtitle="Minimalistic and easy-to-use word processor crafted mindfully to serve all your writing needs."
          iconHeader={<FileText className="text-blue-500 w-6 h-6" />}
          features={[
            {
              title: "Simple Interface",
              description:
                "Enjoy a clean, distraction-free visual layout that hides advanced editing tools until you need them.",
              icon: <span className="text-2xl text-emerald-500">📝</span>,
            },
            {
              title: "Variety of Templates",
              description:
                "Access a rich gallery of standard document layouts to ensure a consistent style across your office.",
              icon: <span className="text-2xl text-emerald-500">📄</span>,
            },
            {
              title: "Focused Writing Experience",
              description:
                "Focus on your current paragraph by fading out the rest of the document to eliminate distractions.",
              icon: <span className="text-2xl text-emerald-500">🎯</span>,
            },
            {
              title: "Comfortable Viewing",
              description:
                "Activate our high-contrast dark mode to protect your eyes and write comfortably in low-light rooms.",
              icon: <span className="text-2xl text-emerald-500">🌙</span>,
            },
            {
              title: "Internet-Free Work Options",
              description:
                "Write files offline from anywhere, and your changes will sync automatically when you reconnect.",
              icon: <span className="text-2xl text-emerald-500">📶</span>,
            },
          ]}
        />

        {/* 2. SHEET CAROUSEL */}
        <StackedCarousel
          title="Zoho Sheet"
          subtitle="Smart, collaborative, and secure spreadsheet data management for your business."
          iconHeader={<FileSpreadsheet className="text-emerald-500 w-6 h-6" />}
          features={[
            {
              title: "Helpful Templates",
              description:
                "Choose from pre-built spreadsheets to track your business budgets and manage projects in seconds.",
              icon: <span className="text-2xl text-emerald-500">📊</span>,
            },
            {
              title: "Pre-Defined Functions",
              description:
                "Perform quick calculations using over 350 built-in mathematical formulas and financial models.",
              icon: (
                <span className="text-xl font-bold text-emerald-500">fx</span>
              ),
            },
            {
              title: "Custom Functions",
              description:
                "Build custom formulas with minimal coding using Deluge scripts to solve unique business tasks.",
              icon: <span className="text-2xl text-emerald-500">🧩</span>,
            },
            {
              title: "Automatic Data Cleaning",
              description:
                "Clean your tables instantly by identifying duplicates and filling in missing cell data in one click.",
              icon: <span className="text-2xl text-emerald-500">🧹</span>,
            },
            {
              title: "Race Charts",
              description:
                "Transform your numbers into dynamic, animated bar charts for advanced visual data presentations.",
              icon: <span className="text-2xl text-emerald-500">📈</span>,
            },
          ]}
        />

        {/* 3. SHOW CAROUSEL */}
        <StackedCarousel
          title="Zoho Show"
          subtitle="Create and deliver engaging presentations from anywhere in the world."
          iconHeader={<Presentation className="text-red-400 w-6 h-6" />}
          features={[
            {
              title: "Contextual UI",
              description:
                "Create high-quality presentations using a responsive layout that displays design tools on demand.",
              icon: <span className="text-2xl text-red-400">🖥️</span>,
            },
            {
              title: "Creative Design Options",
              description:
                "Engage your clients with a wide selection of custom templates and professional slide styles.",
              icon: <span className="text-2xl text-red-400">🎨</span>,
            },
            {
              title: "Video and Animation",
              description:
                "Enrich your slides by adding smooth transition effects, background audio, and corporate video clips.",
              icon: <span className="text-2xl text-red-400">🎬</span>,
            },
            {
              title: "Cloud Repository",
              description:
                "Store and share verified presentation templates and company fonts in a single, secure cloud space.",
              icon: <span className="text-2xl text-red-400">☁️</span>,
            },
            {
              title: "Dynamic Data Displays",
              description:
                "Display complex charts and interactive infographics to keep your audience engaged during meetings.",
              icon: <span className="text-2xl text-red-400">📊</span>,
            },
          ]}
        />
      </div>

      {/* Floating background icons */}
      {/* <div className="absolute top-10 right-4 md:right-20 w-[24rem] h-[3.5rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating1.svg"
          alt="Floating icon 1"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-[45%] left-4 md:left-10 w-[28rem] h-[4.5rem] z-20 hidden xl:block">
        <Image
          src="/revamp/zoho/zohoFloating2.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div> */}
      {/* <div className="absolute bottom-[40%] right-4 md:right-10 w-[22rem] h-[4rem] z-20 hidden xl:block">
        <Image
          src="/revamp/zoho/zohoFloating3.svg"
          alt="Floating icon 3"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-20 -left-10 w-[12rem] h-[14rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating2.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-1/4 -right-10 w-[12rem] h-[14rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating3.svg"
          alt="Floating icon 3"
          fill
          className="object-contain"
        />
      </div> */}

      {/* Standard Full-Bleed Absolute Background Vector Graphic */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] z-10 pointer-events-none">
        <Image
          src="/revamp/zoho/bgzoho.svg"
          alt="Zoho section background graphic"
          fill
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}
