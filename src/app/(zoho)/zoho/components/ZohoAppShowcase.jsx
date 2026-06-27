"use client";

import { useState } from "react";
import Image from "next/image";
import {
    Mail,
    Calendar,
    MessageSquare,
    Globe,
    HardDrive,
    Edit3,
    Grid,
    PlaySquare,
    Video,
    Bell,
} from "lucide-react";

const NAV_TABS = [
    { id: "mail", label: "Mail", icon: Mail, image: "/revamp/zoho/mail-dashboard.jpg" },
    { id: "cliq", label: "Cliq", icon: MessageSquare, image: "/revamp/zoho/cliq-dashboard.jpg" },
    { id: "connect", label: "Connect", icon: Globe, image: "/revamp/zoho/connect-dashboard.jpg" },
    { id: "calendar", label: "Calendar", icon: Calendar, image: "/revamp/zoho/calendar-dashboard.jpg" },
    { id: "workdrive", label: "WorkDrive", icon: HardDrive, image: "/revamp/zoho/workdrive-dashboard.jpg" },
    { id: "writer", label: "Writer", icon: Edit3, image: "/revamp/zoho/writer-dashboard.jpg" },
    { id: "sheet", label: "Sheet", icon: Grid, image: "/revamp/zoho/sheet-dashboard.jpg" },
    { id: "show", label: "Show", icon: PlaySquare, image: "/revamp/zoho/show-dashboard.jpg" },
    { id: "meeting", label: "Meeting", icon: Video, image: "/revamp/zoho/meeting-dashboard.jpg" },
];

export default function ZohoAppShowcase() {
    const [activeTab, setActiveTab] = useState("mail");
    const currentTab = NAV_TABS.find((t) => t.id === activeTab) || NAV_TABS[0];
    return (
        <div className="relative w-full h-full flex items-end justify-center rounded-tl-3xl rounded-tr-3xl lg:rounded-tl-none lg:rounded-tr-none overflow-hidden">

            {/* Device frame — sits at the bottom of the green zone, slightly cropped */}
            <div className="relative w-full rounded-t-[18px] border-[3px] border-b-0 border-[#8B8A8F] bg-[#8B8A8F] " >
                <div
                    className="relative w-full rounded-t-[18px] border-[15px] border-b-0 border-[#1a1a1a] bg-[#1a1a1a] "
                >
                    {/* Inner browser chrome */}
                    <div className="rounded-t-[13px] overflow-hidden bg-white flex flex-col">
                        {/* ── Zoho Workplace top navigation ── */}
                        <header className="flex items-center bg-white text-[#1c1c1c] px-3 h-11 gap-3 flex-shrink-0">
                            {/* Brand */}
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                <div className="h-6 w-6 rounded-md items-center justify-center">
                                    <span className="text-[#1c1c1c] font-bold text-[10px] leading-none">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path d="M956.8 266.5c-.1-6.7-3.7-13.6-10-17.1L522 4.2a19.87 19.87 0 0 0-20 0L77.2 249.4c-5.8 3.4-10.1 10-10 17.3v490.5c0 7.2 3.8 13.8 10 17.3L502 1019.8c5.4 3.1 13.1 4 20 0l424.8-245.2c6.2-3.6 10-10.2 10-17.3V266.8v-.3zM512 44.6l384.8 222.2-214.9 124-125.7-72.6c14.9-12.6 24.3-31.5 24.3-52.5 0-38-30.9-68.8-68.8-68.8s-68.8 30.9-68.8 68.8c0 21.1 9.6 40 24.6 52.7l-125.3 72.4-215-124L512 44.6zM283.2 608.2h0c4.9-2.8 10.3-4.2 15.6-4.2 10.8 0 21.2 5.6 27 15.5 8.6 14.9 3.5 34-11.4 42.6s-34 3.5-42.6-11.3c-4.2-7.2-5.3-15.6-3.1-23.6 2.2-8.1 7.3-14.8 14.5-19zm228.5-311.3c-17.2 0-31.2-14-31.2-31.2s14-31.2 31.2-31.2 31.2 14 31.2 31.2-14 31.2-31.2 31.2zm.3 42l129.9 75-129.9 75-129.9-75 129.9-75zm20 184.6l129.9-75v150l-129.9 75v-150zM107.2 301.4l214.9 124.1v144.9c-1.8-.7-3.7-1.2-5.5-1.7-17.8-4.7-36.3-2.3-52.2 6.9h0c-15.9 9.2-27.3 24.1-32 41.8s-2.3 36.3 6.9 52.2 24.1 27.3 41.8 32c5.9 1.6 11.9 2.3 17.8 2.3 12 0 23.8-3.1 34.4-9.3 18.2-10.5 29.8-28.2 33.2-47.4l61.6 35.6a20.03 20.03 0 0 0 10 2.7 19.97 19.97 0 0 0 17.3-10c5.5-9.6 2.2-21.8-7.3-27.3L362 598.5v-150l129.9 75v444.3L107.2 745.7V301.4zM532 967.9V719.8l159.9-92.3c6.2-3.6 10-10.2 10-17.3V425.5l214.9-124.1v444.3L532 967.9z" fill="#e42527"/></svg>
                                    </span>
                                </div>
                                <span className="text-[#1c1c1c] font-semibold text-xs tracking-wide">Workplace</span>
                            </div>

                            {/* Nav tabs */}
                            <nav className="flex items-end gap-0 overflow-x-auto h-full flex-1 scrollbar-none">
                                {NAV_TABS.map(({ id, label, icon: Icon }) => {
                                    const active = id === activeTab;
                                    return (
                                        <button
                                            key={id}
                                            onClick={() => setActiveTab(id)}
                                            className={`relative flex items-center gap-1 px-2.5 h-full text-[11px] font-medium whitespace-nowrap transition-colors flex-shrink-0 ${active
                                                    ? "text-blue-600"
                                                    : "text-gray-600"
                                                }`}
                                        >
                                            <Icon className="h-3 w-3" />
                                            {label}
                                            {active && (
                                                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DC2022]" />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>

                            {/* Right controls */}
                            <div className="flex items-center gap-1.5 flex-shrink-0 ml-auto">
                                <div className="relative">
                                    <div className="h-6 w-6 flex items-center justify-center rounded-full bg-gray-700 cursor-pointer hover:bg-gray-600 transition-colors">
                                        <Bell className="h-3.5 w-3.5 text-gray-300" />
                                    </div>
                                    <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#DC2022] text-white text-[7px] flex items-center justify-center font-bold">
                                        5
                                    </span>
                                </div>
                                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-orange-400 to-red-500 overflow-hidden cursor-pointer border-2 border-gray-600 flex items-center justify-center flex-shrink-0">
                                    <span className="text-white text-[9px] font-bold">A</span>
                                </div>
                            </div>
                        </header>

                        {/* ── Dashboard image ── */}
                        <div className="relative w-full" style={{ height: 440 }}>
                            <Image
                                key={currentTab.id}
                                src={currentTab.image}
                                alt={`${currentTab.label} — Zoho Workplace`}
                                fill
                                className="object-cover object-top"
                                priority={currentTab.id === "mail"}
                            />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}