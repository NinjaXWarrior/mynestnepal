"use client";

import FeaturedApps from "@/components/ui/FeaturedApps";
import { DjangoLogo, NodeIcon, ShopIcon, TomcatIcon, WindowLogo } from "@/icons/tempIcons";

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

export default function PythonHostingFeatured() {
  return (
    <section className="py-6 md:py-12 container antialiased">
      <FeaturedApps
      platforms = {DEFAULT_PLATFORMS}
      categories = {DEFAULT_CATEGORIES}
      />
    </section>
  );
}
