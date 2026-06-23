import StackedCarousel from "@/components/reusables/StackedCarousel";
import Image from "next/image";

export default function WorkspaceFeaturesPage() {
  return (
    <section className="relative overflow-hidden w-full bg-[#F5F5F7]">
      {/* 
        Background image layer explicitly sized to scale seamlessly without cropping.
        We use an inline block image at full width to naturally preserve its exact asset aspect ratio.
      */}
      <div className="absolute inset-x-0 top-0 z-0 pointer-events-none w-full h-full">
        <Image
          src="/revamp/zoho/stone-bg.webp"
          alt="Workspace Section Background"
          width={1920} // Match your background image's actual aspect width
          height={1080} // Match your background image's actual aspect height
          priority
          className="w-full h-full object-stretch object-center hidden md:absolute"
        />
      </div>

      {/* Margins/paddings applied strictly inside the relative overlay to float smoothly above */}
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto py-8 sm:py-12 lg:py-16 space-y-16">
        {/* 1. WRITER CAROUSEL */}
        <StackedCarousel
          title="Zoho Writer"
          subtitle="Minimalistic and easy-to-use word processor crafted mindfully to serve all your writing needs."
          iconHeader={
            <Image
              src="/revamp/zoho/writer.svg"
              alt="Zoho Writer icon"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
          }
          features={[
            {
              title: "Simple Interface",
              description:
                "Enjoy a clean, distraction-free visual layout that hides advanced editing tools until you need them.",
              icon: <Image
                src={"/revamp/zoho/simple.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Variety of Templates",
              description:
                "Access a rich gallery of standard document layouts to ensure a consistent style across your office.",
              icon: <Image
                src={"/revamp/zoho/variety.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Focused Writing Experience",
              description:
                "Focus on your current paragraph by fading out the rest of the document to eliminate distractions.",
              icon: <Image
                src={"/revamp/zoho/focus.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Comfortable Viewing",
              description:
                "Activate our high-contrast dark mode to protect your eyes and write comfortably in low-light rooms.",
              icon: <Image
                src={"/revamp/zoho/comfort.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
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
          iconHeader={
            <Image
              src="/revamp/zoho/sheet.svg"
              alt="Zoho Sheet icon"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
          }
          features={[
            {
              title: "Helpful Templates",
              description:
                "Choose from pre-built spreadsheets to track your business budgets and manage projects in seconds.",
              icon: <Image
                src={"/revamp/zoho/helpful.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Pre-Defined Functions",
              description:
                "Perform quick calculations using over 350 built-in mathematical formulas and financial models.",
              icon: (
                <Image
                  src={"/revamp/zoho/predefined.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                />
              ),
            },
            {
              title: "Custom Functions",
              description:
                "Build custom formulas with minimal coding using Deluge scripts to solve unique business tasks.",
              icon: <Image
                src={"/revamp/zoho/custom.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Automatic Data Cleaning",
              description:
                "Clean your tables instantly by identifying duplicates and filling in missing cell data in one click.",
              icon: <Image
                src={"/revamp/zoho/autocleaner.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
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
          iconHeader={
            <Image
              src="/revamp/zoho/show.svg"
              alt="Zoho Show icon"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
          }
          features={[
            {
              title: "Contextual UI",
              description:
                "Create high-quality presentations using a responsive layout that displays design tools on demand.",
              icon: <Image
                src={"/revamp/zoho/contextual.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Creative Design Options",
              description:
                "Engage your clients with a wide selection of custom templates and professional slide styles.",
              icon: <Image
                src={"/revamp/zoho/creative.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Video and Animation",
              description:
                "Enrich your slides by adding smooth transition effects, background audio, and corporate video clips.",
              icon: <Image
                src={"/revamp/zoho/video.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Cloud Repository",
              description:
                "Store and share verified presentation templates and company fonts in a single, secure cloud space.",
              icon: <Image
                src={"/revamp/zoho/cloud.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
            {
              title: "Dynamic Data Displays",
              description:
                "Display complex charts and interactive infographics to keep your audience engaged during meetings.",
              icon: <Image
                src={"/revamp/zoho/video.png"}
                height={60}
                width={60}
                alt="contextual ui"
              />,
            },
          ]}
        />
      </div>
    </section>
  );
}