import StackedCarousel from "@/components/reusables/StackedCarousel";
import {
  FileText,
  Spreadsheet,
  Presentation,
  FileSpreadsheet,
} from "lucide-react";
import Image from "next/image";

export default function WorkspaceFeaturesPage() {
  return (
    <section className="bg-[#F5F5F7] space-y-16  relative overflow-hidden">
      <div className="relative z-50 container">
        {/* 1. WRITER CAROUSEL */}
        <StackedCarousel
          title="Writer"
          subtitle="Minimalistic and easy-to-use word processor crafted mindfully to serve all your writing needs."
          iconHeader={<FileText className="text-blue-500 w-6 h-6" />}
          features={[
            {
              title: "Helpful templates",
              description:
                "Choose from various templates that help you track and organize your information.",
              icon: <span className="text-2xl text-emerald-500">📊</span>,
            },
            {
              title: "Pre-defined functions",
              description:
                "From basic to complex, perform calculations quickly with our 350+ pre-defined functions.",
              icon: (
                <span className="text-xl font-bold text-emerald-500">fx</span>
              ),
            },
            {
              title: "Custom functions",
              description:
                "Need to perform a calculation that's not covered by Sheet? Create your own personalized function with minimal coding using the Deluge integration.",
              icon: <span className="text-2xl text-emerald-500">🧩</span>,
            },
            {
              title: "Helpful templates",
              description:
                "Choose from various templates that help you track and organize your information.",
              icon: <span className="text-2xl text-emerald-500">📊</span>,
            },
            {
              title: "Pre-defined functions",
              description:
                "From basic to complex, perform calculations quickly with our 350+ pre-defined functions.",
              icon: (
                <span className="text-xl font-bold text-emerald-500">fx</span>
              ),
            },
            {
              title: "Custom functions",
              description:
                "Need to perform a calculation that's not covered by Sheet? Create your own personalized function with minimal coding using the Deluge integration.",
              icon: <span className="text-2xl text-emerald-500">🧩</span>,
            },
          ]}
        />

        {/* 2. SHEET CAROUSEL */}
        <StackedCarousel
          title="Sheet"
          subtitle="Smart, collaborative, and secure spreadsheet data management for your business."
          iconHeader={<FileSpreadsheet className="text-emerald-500 w-6 h-6" />}
          features={[
            {
              title: "Helpful templates",
              description:
                "Choose from various templates that help you track and organize your information.",
              icon: <span className="text-2xl text-emerald-500">📊</span>,
            },
            {
              title: "Pre-defined functions",
              description:
                "From basic to complex, perform calculations quickly with our 350+ pre-defined functions.",
              icon: (
                <span className="text-xl font-bold text-emerald-500">fx</span>
              ),
            },
            {
              title: "Custom functions",
              description:
                "Need to perform a calculation that's not covered by Sheet? Create your own personalized function with minimal coding using the Deluge integration.",
              icon: <span className="text-2xl text-emerald-500">🧩</span>,
            },
            {
              title: "Helpful templates",
              description:
                "Choose from various templates that help you track and organize your information.",
              icon: <span className="text-2xl text-emerald-500">📊</span>,
            },
            {
              title: "Pre-defined functions",
              description:
                "From basic to complex, perform calculations quickly with our 350+ pre-defined functions.",
              icon: (
                <span className="text-xl font-bold text-emerald-500">fx</span>
              ),
            },
            {
              title: "Custom functions",
              description:
                "Need to perform a calculation that's not covered by Sheet? Create your own personalized function with minimal coding using the Deluge integration.",
              icon: <span className="text-2xl text-emerald-500">🧩</span>,
            },
          ]}
        />

        {/* 3. SHOW CAROUSEL */}
        <StackedCarousel
          title="Show"
          subtitle="Create and deliver engaging presentations from anywhere in the world."
          iconHeader={<Presentation className="text-red-400 w-6 h-6" />}
          features={[
            {
              title: "Contextual UI",
              description:
                "Experience a clutter-free and intuitive interface that empowers you to create professional-quality presentations.",
              icon: <span className="text-2xl text-red-400">🖥️</span>,
            },
            {
              title: "Creative design options",
              description:
                "Engage your audience and create compelling content with our wide range of templates.",
              icon: <span className="text-2xl text-red-400">🎨</span>,
            },
            {
              title: "Video and animation",
              description:
                "Illustrate your message using creative animation options. Enhance your story by adding audio and video to your slides.",
              icon: <span className="text-2xl text-red-400">🎬</span>,
            },
            {
              title: "Contextual UI",
              description:
                "Experience a clutter-free and intuitive interface that empowers you to create professional-quality presentations.",
              icon: <span className="text-2xl text-red-400">🖥️</span>,
            },
            {
              title: "Creative design options",
              description:
                "Engage your audience and create compelling content with our wide range of templates.",
              icon: <span className="text-2xl text-red-400">🎨</span>,
            },
            {
              title: "Video and animation",
              description:
                "Illustrate your message using creative animation options. Enhance your story by adding audio and video to your slides.",
              icon: <span className="text-2xl text-red-400">🎬</span>,
            },
          ]}
        />
      </div>

      {/* Floating background icons */}
      <div className="absolute top-10 right-40 w-120 h-10 z-20 hidden md:block">
        <Image
          src="/revamp/zoho/zohoFloating1.svg"
          alt="Floating icon 1"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-[80vh] left-40 w-120 h-25 z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating1.svg"
          alt="Floating icon 1"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-[70vh] right-40 w-120 h-25 z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating1.svg"
          alt="Floating icon 1"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-50 -left-27 w-50 h-70 z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating2.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-1/4 -right-27 w-50 h-70 z-20 hidden lg:block ">
        <Image
          src="/revamp/zoho/zohoFloating4.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div>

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
