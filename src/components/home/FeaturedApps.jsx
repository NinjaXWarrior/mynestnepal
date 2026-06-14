"use client";

import React, { useState, useMemo } from 'react';
import { FlipReveal, FlipRevealItem } from "@/components/home/ui/flip-reveal";
import { ToggleGroup, ToggleGroupItem } from "@/components/home/ui/toggle-group";
import { DjangoLogo, NodeIcon, ShopIcon, TomcatIcon, WindowLogo } from '@/icons/tempIcons';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';


const platforms = [
  { 
    id: 1, 
    name: 'Web App', 
    icon: <ShopIcon />, 
    color: 'bg-green-100 text-green-600', 
    category: 'code-based',
    content: {
      badge: 'Web Hosting',
      title: 'Web App Hosting',
      description: 'Deploy your web applications with ease. Our platform supports multiple frameworks and provides automatic scaling, SSL certificates, and 99.9% uptime guarantee.',
      features: [
        'Automatic SSL certificates and HTTPS enforcement',
        'One-click deployment from Git repositories',
        'Built-in CDN for faster global content delivery'
      ],
      buttonText: 'View Web App Plans'
    }
  },
  { 
    id: 2, 
    name: 'Tomcat', 
    icon: <TomcatIcon />, 
    color: 'bg-amber-100 text-amber-600', 
    category: 'hosting',
    content: {
      badge: 'Application Server',
      title: 'Tomcat Hosting',
      description: 'Enterprise-grade Apache Tomcat hosting with optimized configurations. Perfect for Java web applications with full control over server settings and deployments.',
      features: [
        'Pre-configured Tomcat with latest security patches',
        'Custom JVM tuning for optimal performance',
        'Automated backup and rollback capabilities'
      ],
      buttonText: 'Explore Tomcat Plans'
    }
  },
  { 
    id: 3, 
    name: 'Node.js', 
    icon: <NodeIcon />, 
    color: 'bg-stone-100 text-stone-700', 
    category: 'code-based',
    content: {
      badge: 'Runtime Environment',
      title: 'Node.js Hosting',
      description: 'High-performance Node.js hosting with support for all major frameworks including Express, NestJS, and Next.js. Enjoy real-time monitoring and auto-scaling capabilities.',
      features: [
        'Support for latest Node.js LTS versions',
        'WebSocket and real-time application support',
        'Integrated monitoring with performance metrics'
      ],
      buttonText: 'Check Node.js Plans'
    }
  },
  { 
    id: 4, 
    name: 'Django', 
    icon: <DjangoLogo />, 
    color: 'bg-emerald-100 text-emerald-800 font-serif font-bold text-xl', 
    category: 'code-based',
    content: {
      badge: 'Python Framework',
      title: 'Django Hosting',
      description: 'Optimized hosting for Django applications with PostgreSQL database, Redis caching, and automated migrations. Built for Python developers who demand reliability.',
      features: [
        'Pre-installed Django dependencies and virtual environments',
        'Integrated PostgreSQL and Redis for optimal performance',
        'Automatic database migrations on deployment'
      ],
      buttonText: 'View Django Plans'
    }
  },
  { 
    id: 5, 
    name: 'Node.js Alt', 
    icon: <NodeIcon />, 
    color: 'bg-stone-100 text-green-600', 
    category: 'vps',
    content: {
      badge: 'VPS Solution',
      title: 'Node.js VPS',
      description: 'Full control over your Node.js environment with dedicated VPS resources. Install any package, configure custom services, and scale vertically as needed.',
      features: [
        'Root access with full system control',
        'Dedicated CPU and RAM resources',
        'Custom firewall and security configurations'
      ],
      buttonText: 'Explore VPS Plans'
    }
  },
  { 
    id: 6, 
    name: 'Windows/MS', 
    icon: <WindowLogo />, 
    color: 'bg-blue-100 text-blue-500', 
    category: 'business',
    content: {
      badge: 'Enterprise Solutions',
      title: 'Windows Server Hosting',
      description: 'Professional Windows Server hosting with support for ASP.NET, MSSQL, and other Microsoft technologies. Ideal for businesses requiring Windows-specific applications.',
      features: [
        'Latest Windows Server with regular updates',
        'Microsoft SQL Server and ASP.NET support',
        'Active Directory integration available'
      ],
      buttonText: 'Check Enterprise Plans'
    }
  },
];

export default function DjangoHosting() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedPlatform1, setSelectedPlatform1] = useState(platforms[3]); // Default to Django
  const [selectedPlatform2, setSelectedPlatform2] = useState(platforms[5]); // Default to Windows

  // Calculate filtered platforms and check if single item
  const filteredPlatforms = useMemo(() => {
    if (activeTab === "all") return platforms;
    return platforms.filter(p => p.category === activeTab);
  }, [activeTab]);

  const isSingleItem = filteredPlatforms.length === 1;

  return (
    <section className="   xl:px-0 py-6 md:py-12 space-y-18 container  antialiased">
      <div className=" container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-block">
            <span className="home-badge text-sm font-semibold px-4 py-1.5 rounded-full transition-all duration-500">
              {selectedPlatform1.content.badge}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight transition-all duration-500">
            {selectedPlatform1.content.title}
          </h1>

          {/* Description */}
          <p className="text-slate-600 leading-relaxed text-sm md:text-base transition-all duration-500">
            {selectedPlatform1.content.description}
          </p>

          {/* Features Checklist */}
          <ul className="space-y-3 pt-2">
            {selectedPlatform1.content.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 text-sm transition-all duration-500">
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

          {/* Action Button */}
          <div className="pt-4">
            <button className="border border-[#1E62FB] text-[#1E62FB] font-medium text-sm px-6 py-3 rounded-lg  transition flex gap-2 items-center duration-200">
              {selectedPlatform1.content.buttonText} <ArrowRight />
            </button>
          </div>
        </div>

        {/* Right Column: Visual Component Grid */}
        <div className="lg:col-span-5   space-y-8 ">

          {/* Top Filter Bar */}
          <ToggleGroup
            type="single"
            className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit  p-1.5 rounded-lg flex flex-wrap items-center gap-1 md:gap-2 "
            value={activeTab}
            onValueChange={(value) => value && setActiveTab(value)}
          >
            <ToggleGroupItem
              value="all"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              All
            </ToggleGroupItem>
            <ToggleGroupItem
              value="code-based"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Code-Based
            </ToggleGroupItem>
            <ToggleGroupItem
              value="hosting"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Hosting
            </ToggleGroupItem>
            <ToggleGroupItem
              value="vps"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              VPS
            </ToggleGroupItem>
            <ToggleGroupItem
              value="business"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Business
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Icons Grid Layout with FlipReveal */}
          <FlipReveal
            className={cn(
              "grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-lg p-6 transition-all duration-500",
              isSingleItem && "flex justify-center"
            )}
            keys={[activeTab]}
            showClass="flex"
            hideClass="hidden"
          >
            {platforms.map((platform) => (
              <FlipRevealItem key={platform.id} flipKey={platform.category}>
                <div 
                  onClick={() => setSelectedPlatform1(platform)}
                  className={cn(
                    "flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300",
                    selectedPlatform1.id === platform.id && "scale-105"
                  )}
                >
                  {/* Icon Wrapper Card */}
                  <div className={cn(
                    "w-20 h-20 bg-white border rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:shadow-lg group-hover:-translate-y-0.5 transition duration-200",
                    selectedPlatform1.id === platform.id ? "border-blue-500 border-2 shadow-blue-200" : "border-slate-100"
                  )}>
                    <div className="w-14 h-14 min-w-14 min-h-14 rounded-lg flex items-center justify-center shrink-0">
                      {platform.icon}
                    </div>
                  </div>
                  {/* Caption label */}
                  <span className={cn(
                    "text-sm font-medium group-hover:text-slate-800 transition",
                    selectedPlatform1.id === platform.id ? "text-blue-600 font-semibold" : "text-slate-500"
                  )}>
                    {platform.name}
                  </span>
                </div>
              </FlipRevealItem>
            ))}
          </FlipReveal>

        </div>

      </div>



      <div className=" container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-5 flex flex-col justify-start   space-y-8 ">

          {/* Top Filter Bar */}
          <ToggleGroup
            type="single"
            className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit  p-1.5 rounded-lg flex flex-wrap items-center gap-1 md:gap-2 "
            value={activeTab}
            onValueChange={(value) => value && setActiveTab(value)}
          >
            <ToggleGroupItem
              value="all"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              All
            </ToggleGroupItem>
            <ToggleGroupItem
              value="code-based"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Code-Based
            </ToggleGroupItem>
            <ToggleGroupItem
              value="hosting"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Hosting
            </ToggleGroupItem>
            <ToggleGroupItem
              value="vps"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              VPS
            </ToggleGroupItem>
            <ToggleGroupItem
              value="business"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Business
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Icons Grid Layout with FlipReveal */}
          <FlipReveal
            className={cn(
              "grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-lg p-6 transition-all duration-500",
              isSingleItem && "flex justify-center"
            )}
            keys={[activeTab]}
            showClass="flex"
            hideClass="hidden"
          >
            {platforms.map((platform) => (
              <FlipRevealItem key={platform.id} flipKey={platform.category}>
                <div 
                  onClick={() => setSelectedPlatform2(platform)}
                  className={cn(
                    "flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300",
                    selectedPlatform2.id === platform.id && "scale-105"
                  )}
                >
                  {/* Icon Wrapper Card */}
                  <div className={cn(
                    "w-20 h-20 bg-white border rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:shadow-lg group-hover:-translate-y-0.5 transition duration-200",
                    selectedPlatform2.id === platform.id ? "border-blue-500 border-2 shadow-blue-200" : "border-slate-100"
                  )}>
                    <div className="w-14 h-14 min-w-14 min-h-14 rounded-lg flex items-center justify-center shrink-0">
                      {platform.icon}
                    </div>
                  </div>
                  {/* Caption label */}
                  <span className={cn(
                    "text-sm font-medium group-hover:text-slate-800 transition",
                    selectedPlatform2.id === platform.id ? "text-blue-600 font-semibold" : "text-slate-500"
                  )}>
                    {platform.name}
                  </span>
                </div>
              </FlipRevealItem>
            ))}
          </FlipReveal>

        </div>

        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-block">
            <span className="home-badge text-sm font-semibold px-4 py-1.5 rounded-full transition-all duration-500">
              {selectedPlatform2.content.badge}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight transition-all duration-500">
            {selectedPlatform2.content.title}
          </h1>

          {/* Description */}
          <p className="text-slate-600 leading-relaxed text-sm md:text-base transition-all duration-500">
            {selectedPlatform2.content.description}
          </p>

          {/* Features Checklist */}
          <ul className="space-y-3 pt-2">
            {selectedPlatform2.content.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 text-sm transition-all duration-500">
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

          {/* Action Button */}
          <div className="pt-4">
         <button className="border border-[#1E62FB] text-[#1E62FB] font-medium text-sm px-6 py-3 rounded-lg  transition flex gap-2 items-center duration-200">
              {selectedPlatform1.content.buttonText} <ArrowRight />
            </button>
          </div>
        </div>

        {/* Right Column: Visual Component Grid */}


      </div>

    </section>
  );
}