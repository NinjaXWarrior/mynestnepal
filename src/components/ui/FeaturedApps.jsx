"use client";

import React, {
  useState,
  useMemo,
  useCallback,
  useTransition,
  memo,
} from "react";
import { FlipReveal, FlipRevealItem } from "@/components/home/ui/flip-reveal";
import { ToggleGroup, ToggleGroupItem } from "@/components/home/ui/toggle-group";
import { DjangoLogo, NodeIcon, ShopIcon, TomcatIcon, WindowLogo } from "@/icons/tempIcons";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import HoverButton from "./HoverButton";

// ─── Default data ─────────────────────────────────────────────────────────────
const DEFAULT_PLATFORMS = [
  {
    id: 1,
    name: "Web App",
    icon: <ShopIcon />,
    category: "code-based",
    content: {
      badge: "Web Hosting",
      title: "Web App Hosting",
      description:
        "Deploy your web applications with ease. Our platform supports multiple frameworks and provides automatic scaling, SSL certificates, and 99.9% uptime guarantee.",
      features: [
        "Automatic SSL certificates and HTTPS enforcement",
        "One-click deployment from Git repositories",
        "Built-in CDN for faster global content delivery",
      ],
      buttonText: "View Web App Plans",
      href: "#",
    },
  },
  {
    id: 2,
    name: "Tomcat",
    icon: <TomcatIcon />,
    category: "hosting",
    content: {
      badge: "Application Server",
      title: "Tomcat Hosting",
      description:
        "Enterprise-grade Apache Tomcat hosting with optimized configurations. Perfect for Java web applications with full control over server settings and deployments.",
      features: [
        "Pre-configured Tomcat with latest security patches",
        "Custom JVM tuning for optimal performance",
        "Automated backup and rollback capabilities",
      ],
      buttonText: "Explore Tomcat Plans",
      href: "#",
    },
  },
  {
    id: 3,
    name: "Node.js",
    icon: <NodeIcon />,
    category: "code-based",
    content: {
      badge: "Runtime Environment",
      title: "Node.js Hosting",
      description:
        "High-performance Node.js hosting with support for all major frameworks including Express, NestJS, and Next.js. Enjoy real-time monitoring and auto-scaling capabilities.",
      features: [
        "Support for latest Node.js LTS versions",
        "WebSocket and real-time application support",
        "Integrated monitoring with performance metrics",
      ],
      buttonText: "Check Node.js Plans",
      href: "#",
    },
  },
  {
    id: 4,
    name: "Django",
    icon: <DjangoLogo />,
    category: "code-based",
    content: {
      badge: "Python Framework",
      title: "Django Hosting",
      description:
        "Optimized hosting for Django applications with PostgreSQL database, Redis caching, and automated migrations. Built for Python developers who demand reliability.",
      features: [
        "Pre-installed Django dependencies and virtual environments",
        "Integrated PostgreSQL and Redis for optimal performance",
        "Automatic database migrations on deployment",
      ],
      buttonText: "View Django Plans",
      href: "#",
    },
  },
  {
    id: 5,
    name: "Node.js VPS",
    icon: <NodeIcon />,
    category: "vps",
    content: {
      badge: "VPS Solution",
      title: "Node.js VPS",
      description:
        "Full control over your Node.js environment with dedicated VPS resources. Install any package, configure custom services, and scale vertically as needed.",
      features: [
        "Root access with full system control",
        "Dedicated CPU and RAM resources",
        "Custom firewall and security configurations",
      ],
      buttonText: "Explore VPS Plans",
      href: "#",
    },
  },
  {
    id: 6,
    name: "Windows/MS",
    icon: <WindowLogo />,
    category: "business",
    content: {
      badge: "Enterprise Solutions",
      title: "Windows Server Hosting",
      description:
        "Professional Windows Server hosting with support for ASP.NET, MSSQL, and other Microsoft technologies. Ideal for businesses requiring Windows-specific applications.",
      features: [
        "Latest Windows Server with regular updates",
        "Microsoft SQL Server and ASP.NET support",
        "Active Directory integration available",
      ],
      buttonText: "Check Enterprise Plans",
      href: "#",
    },
  },
];

const DEFAULT_CATEGORIES = [
  { value: "all",        label: "All" },
  { value: "code-based", label: "Framework" },
  { value: "hosting",    label: "Hosting" },
  { value: "vps",        label: "VPS" },
  { value: "business",   label: "Business" },
];

// ─── Sub-components (memoized) ────────────────────────────────────────────────

// Only re-renders when `platform` prop changes — completely isolated from grid state
const PlatformContent = memo(function PlatformContent({ platform, isPending }) {
  const { badge, title, description, features, buttonText, href } = platform.content;

  return (
    <div
      className="space-y-6 transition-opacity duration-150"
      style={{ opacity: isPending ? 0.6 : 1 }}
    >
      <span className="home-badge text-sm font-semibold px-4 py-1.5 rounded-full">
        {badge}
      </span>

      <h2 className="text-4xl mt-4 md:text-5xl font-bold text-slate-950 tracking-tight">
        {title}
      </h2>

      <p className="text-slate-600 leading-relaxed text-sm md:text-base">
        {description}
      </p>

      <ul className="space-y-3 pt-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
            <svg
              className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <HoverButton className="mt-2 bg-transparent px-0! mx-0!">
        <a
          href={href ?? "#"}
          className="border border-[#1E62FB] text-[#1E62FB] font-medium text-sm px-6 py-3 rounded-lg hover:bg-blue-50 inline-flex items-center gap-2 transition-colors duration-150"
        >
          {buttonText} <ArrowRight className="w-4 h-4" />
        </a>
      </HoverButton>
    </div>
  );
});

// Only re-renders when grid-specific props change — isolated from content updates
const PlatformIconGrid = memo(function PlatformIconGrid({
  platforms,
  categories,
  selectedId,
  onSelect,
  activeTab,
  onTabChange,
  flipKeys,
}) {
  const isSingleItem = useMemo(() => {
    if (activeTab === "all") return platforms.length === 1;
    return platforms.filter((p) => p.category === activeTab).length === 1;
  }, [activeTab, platforms]);

  return (
    <div className="space-y-6">
      {/* Filter tabs */}
      <ToggleGroup
        type="single"
        className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit p-1.5 rounded-lg flex overflow-x-auto text-nowrap items-center gap-1 md:gap-2"
        value={activeTab}
        onValueChange={onTabChange}
      >
        {categories.map((cat) => (
          <ToggleGroupItem
            key={cat.value}
            value={cat.value}
            className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium  px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors duration-150"
          >
            {cat.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {/* Icon grid — flipKeys is a stable memoized array so GSAP only fires on real tab changes */}
      <FlipReveal
        className={cn(
          "grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-lg p-6",
          isSingleItem && "flex justify-center"
        )}
        keys={flipKeys}
        showClass="flex"
        hideClass="hidden"
      >
        {platforms.map((platform) => {
          const isSelected = selectedId === platform.id;
          return (
            <FlipRevealItem key={platform.id} flipKey={platform.category}>
              <div
                onClick={() => onSelect(platform)}
                className={cn(
                  "flex flex-col items-center gap-2 cursor-pointer",
                  isSelected && "scale-105"
                )}
                style={{ transition: "transform 150ms ease" }}
              >
                {/* Icon card */}
                <div
                  className={cn(
                    "w-20 h-20 bg-white rounded-2xl flex items-center justify-center",
                    // Only animate border, shadow, translate — not all properties
                    isSelected
                      ? "border-2 border-blue-500 shadow-md shadow-blue-200"
                      : "border border-slate-100 shadow-md shadow-slate-200/50",
                    // Hover only on pointer devices (avoids sticky-hover on touch)
                    "md:hover:shadow-lg md:hover:-translate-y-0.5"
                  )}
                  style={{ transition: "box-shadow 150ms ease, transform 150ms ease, border-color 150ms ease" }}
                >
                  <div className="w-14 h-14 min-w-14 min-h-14 rounded-lg flex items-center justify-center shrink-0">
                    {platform.icon}
                  </div>
                </div>

                {/* Label */}
                <span
                  className={cn(
                    "text-sm font-medium",
                    isSelected ? "text-blue-600 font-semibold" : "text-slate-500"
                  )}
                  style={{ transition: "color 150ms ease" }}
                >
                  {platform.name}
                </span>
              </div>
            </FlipRevealItem>
          );
        })}
      </FlipReveal>
    </div>
  );
});

// ─── Main export ──────────────────────────────────────────────────────────────
/**
 * Interactive platform picker with filterable icon grid + content panel.
 *
 * Props:
 *   platforms     – array of platform items (defaults to web-hosting set)
 *   categories    – filter tabs: [{ value, label }]
 *   defaultIndex  – initially selected platform index (default 3)
 *   layout        – "content-left" (default) | "content-right"
 *                   Mobile always shows content above grid regardless of layout.
 */
export default function FeaturedApps({
  platforms = DEFAULT_PLATFORMS,
  categories = DEFAULT_CATEGORIES,
  defaultIndex = 3,
  layout = "content-left",
}) {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedId, setSelectedId] = useState(
    () => (platforms[defaultIndex] ?? platforms[0]).id
  );
  // Deferred transition for the content panel — tab switch keeps grid snappy
  const [isPending, startTransition] = useTransition();

  // Stable array reference: FlipReveal effect only fires when activeTab actually changes
  const flipKeys = useMemo(() => [activeTab], [activeTab]);

  // Derive full platform object from ID — cheap lookup, no extra state
  const selected = useMemo(
    () => platforms.find((p) => p.id === selectedId) ?? platforms[0],
    [platforms, selectedId]
  );

  // Tab change: update filter immediately; auto-select content in a deferred transition
  const handleTabChange = useCallback(
    (value) => {
      if (!value) return;
      setActiveTab(value); // urgent: tab highlights + FlipReveal fires
      startTransition(() => {
        // non-urgent: content panel catches up after grid settles
        setSelectedId((prevId) => {
          const next = value === "all" ? platforms : platforms.filter((p) => p.category === value);
          const stillVisible = next.find((p) => p.id === prevId);
          return stillVisible ? prevId : (next[0]?.id ?? prevId);
        });
      });
    },
    [platforms]
  );

  // Icon click: content updates immediately (user expects instant feedback)
  const handleSelect = useCallback((platform) => {
    setSelectedId(platform.id);
  }, []);

  const contentPanel = (
    <PlatformContent platform={selected} isPending={isPending} />
  );

  const gridPanel = (
    <PlatformIconGrid
      platforms={platforms}
      categories={categories}
      selectedId={selectedId}
      onSelect={handleSelect}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      flipKeys={flipKeys}
    />
  );

  return (
    <div className="grid grid-cols-1 py-12 lg:grid-cols-12 gap-10 lg:gap-12 items-center container antialiased">
      {layout === "content-left" ? (
        <>
          <div className="order-2 lg:order-0 lg:col-span-7">{contentPanel}</div>
          <div className="order-1 lg:order-0 lg:col-span-5">{gridPanel}</div>
        </>
      ) : (
        <>
          <div className="order-1 lg:order-1 lg:col-span-5">{gridPanel}</div>
          <div className="order-2 lg:order-2 lg:col-span-7">{contentPanel}</div>
        </>
      )}
    </div>
  );
}
