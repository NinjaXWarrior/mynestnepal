"use client";

import React, { useState, useMemo } from "react";
import { FlipReveal, FlipRevealItem } from "@/components/home/ui/flip-reveal";
import { ToggleGroup, ToggleGroupItem } from "@/components/home/ui/toggle-group";
import { DjangoLogo, NodeIcon, ShopIcon, TomcatIcon, WindowLogo } from "@/icons/tempIcons";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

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
  { value: "code-based", label: "Code-Based" },
  { value: "hosting",    label: "Hosting" },
  { value: "vps",        label: "VPS" },
  { value: "business",   label: "Business" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function PlatformContent({ platform }) {
  const { badge, title, description, features, buttonText, href } = platform.content;
  return (
    <div className="space-y-6">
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

      <div className="pt-2">
        <a
          href={href ?? "#"}
          className="border border-[#1E62FB] text-[#1E62FB] font-medium text-sm px-6 py-3 rounded-lg transition-colors hover:bg-blue-50 inline-flex items-center gap-2 duration-200"
        >
          {buttonText} <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function PlatformIconGrid({ platforms, categories, selected, onSelect, activeTab, onTabChange }) {
  const filteredPlatforms = useMemo(() => {
    if (activeTab === "all") return platforms;
    return platforms.filter((p) => p.category === activeTab);
  }, [activeTab, platforms]);

  const isSingleItem = filteredPlatforms.length === 1;

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <ToggleGroup
        type="single"
        className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit p-1.5 rounded-lg flex flex-wrap items-center gap-1 md:gap-2"
        value={activeTab}
        onValueChange={onTabChange}
      >
        {categories.map((cat) => (
          <ToggleGroupItem
            key={cat.value}
            value={cat.value}
            className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            {cat.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {/* Icon grid */}
      <FlipReveal
        className={cn(
          "grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-lg p-6",
          isSingleItem && "flex justify-center"
        )}
        keys={[activeTab]}
        showClass="flex"
        hideClass="hidden"
      >
        {platforms.map((platform) => (
          <FlipRevealItem key={platform.id} flipKey={platform.category}>
            <div
              onClick={() => onSelect(platform)}
              className={cn(
                "flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300",
                selected.id === platform.id && "scale-105"
              )}
            >
              <div
                className={cn(
                  "w-20 h-20 bg-white border rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:shadow-lg group-hover:-translate-y-0.5 transition duration-200",
                  selected.id === platform.id
                    ? "border-blue-500 border-2 shadow-blue-200"
                    : "border-slate-100"
                )}
              >
                <div className="w-14 h-14 min-w-14 min-h-14 rounded-lg flex items-center justify-center shrink-0">
                  {platform.icon}
                </div>
              </div>
              <span
                className={cn(
                  "text-sm font-medium group-hover:text-slate-800 transition",
                  selected.id === platform.id
                    ? "text-blue-600 font-semibold"
                    : "text-slate-500"
                )}
              >
                {platform.name}
              </span>
            </div>
          </FlipRevealItem>
        ))}
      </FlipReveal>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
/**
 * Interactive platform picker: a filterable icon grid on one side and
 * the selected platform's content (badge, title, description, features, CTA) on the other.
 *
 * @param {Object}   props
 * @param {Array}    [props.platforms]      Array of platform items (defaults to web-hosting set)
 * @param {Array}    [props.categories]     Filter tab definitions: [{ value, label }]
 * @param {number}   [props.defaultIndex]   Index of the initially selected platform (default 3)
 * @param {"content-left"|"content-right"} [props.layout]
 *   "content-left"  → content 7 cols, grid 5 cols (default)
 *   "content-right" → grid 5 cols, content 7 cols
 *   On mobile, content is always stacked above the grid regardless of layout.
 */
export default function FeaturedApps({
  platforms = DEFAULT_PLATFORMS,
  categories = DEFAULT_CATEGORIES,
  defaultIndex = 3,
  layout = "content-left",
}) {
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState(
    () => platforms[defaultIndex] ?? platforms[0]
  );

  const handleTabChange = (value) => {
    if (!value) return;
    setActiveTab(value);
    // If the currently selected platform is hidden after filter change, auto-select first visible one
    const next = value === "all" ? platforms : platforms.filter((p) => p.category === value);
    if (next.length && !next.find((p) => p.id === selected.id)) {
      setSelected(next[0]);
    }
  };

  const contentCol = (
    <div className={cn(layout === "content-left" ? "lg:col-span-7" : "lg:col-span-7", "order-1 lg:order-none")}>
      <PlatformContent platform={selected} />
    </div>
  );

  const gridCol = (
    <div className={cn("lg:col-span-5", "order-2 lg:order-none")}>
      <PlatformIconGrid
        platforms={platforms}
        categories={categories}
        selected={selected}
        onSelect={setSelected}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center antialiased">
      {layout === "content-left" ? (
        <>
          {contentCol}
          {gridCol}
        </>
      ) : (
        <>
          {/* On desktop: grid left, content right. On mobile: content first via order-* */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <PlatformIconGrid
              platforms={platforms}
              categories={categories}
              selected={selected}
              onSelect={setSelected}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <PlatformContent platform={selected} />
          </div>
        </>
      )}
    </div>
  );
}
