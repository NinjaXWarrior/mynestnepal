import HoverButton from "@/components/ui/HoverButton";
import AppsheetIcon from "@/icons/google/AppSheet.svg";
import CalendarIcon from "@/icons/google/Calendar.svg";
import ChatIcon from "@/icons/google/Chat.svg";
import DocsIcon from "@/icons/google/Docs.svg";
import DriveIcon from "@/icons/google/Drive.svg";
import FormsIcon from "@/icons/google/Forms.svg";
import GeminiIcon from "@/icons/google/Gemini app.svg";
import GmailIcon from "@/icons/google/Gmail.svg";
import KeepIcon from "@/icons/google/Keep.svg";
import MeetIcon from "@/icons/google/Meet.svg";
import NotebookIcon from "@/icons/google/NotebookLM.svg";
import SheetsIcon from "@/icons/google/Sheets.svg";
import SitesIcon from "@/icons/google/Sites.svg";
import SlidesIcon from "@/icons/google/Slides.svg";
import TaskIcon from "@/icons/google/Tasks.svg";
import VidsIcon from "@/icons/google/Vids.svg";
import Image from "next/image";
import Link from "next/link";

const GoogleWorkspaceUI = () => {
  const apps = [
    {
      title: "Gmail",
      icon: GmailIcon,
    },
    {
      title: "Drive",
      icon: DriveIcon,
    },
    {
      title: "Meet",
      icon: MeetIcon,
    },
    {
      title: "Calendar",
      icon: CalendarIcon,
    },
    {
      title: "Chat",
      icon: ChatIcon,
    },
    { title: "Gemini", icon: GeminiIcon },
    {
      title: "Docs",
      icon: DocsIcon,
    },
    {
      title: "Sheets",
      icon: SheetsIcon,
    },
    {
      title: "Slides",
      icon: SlidesIcon,
    },
    {
      title: "Vids",
      icon: VidsIcon,
    },
    {
      title: "Keep",
      icon: KeepIcon,
    },
    {
      title: "Sites",
      icon: SitesIcon,
    },
    {
      title: "Forms",
      icon: FormsIcon,
    },
    {
      title: "Tasks",
      icon: TaskIcon,
    },
    {
      title: "NotebookLM",
      icon: NotebookIcon,
    },
    {
      title: "AppSheet",
      icon: AppsheetIcon,
    },
  ];

  return (
    <div className=" flex flex-col items-center justify-center px-4 pt-12 select-none">
      <div className=" w-full text-center">
        <header className="mb-12 text-[#2A2A2D]">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2A2A2D]! tracking-tight mb-4 leading-tight">
            Everything you need to do your best work.
          </h1>
          <p className="text-base md:text-lg  mx-auto">
            Google Workspace includes:
          </p>
        </header>
        <section className="flex flex-wrap justify-center gap-4 xl:gap-6 container mx-auto mb-6 sm:mb-12">
          {apps.map((app, index) => (
            <div className="" key={index}>
              <div className=" flex items-center justify-center mb-2">
                <Image
                  src={app.icon}
                  alt={`${app.title} icon`}
                  width={40}
                  height={40}
                  className="size-11 lg:size-12"
                />
              </div>
              <span className="text-xs  font-medium text-[#4a4a4a] whitespace-nowrap group-hover:text-black">
                {app.title}
              </span>
            </div>
          ))}
        </section>
        <div className="flex flex-col items-center gap-4 mt-8">
          <Link href="#plans">
            <HoverButton className="bg-[#0056ff]  text-white font-semibold px-6 py-2 rounded-full transition-all duration-200  ">
              Get Google Workspace
            </HoverButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GoogleWorkspaceUI;
