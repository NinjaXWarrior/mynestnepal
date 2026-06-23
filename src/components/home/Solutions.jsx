"use client";

import { GoogleIcon } from "@/icons/google/Google";
import { Microsoft365Icon } from "@/icons/microsoft";
import { ZohoMailIcon } from "@/icons/Zoho";
import ScrollFocusSection from "@/components/ui/ScrollFocusSection";

const solutions = [
  {
    id: "google-workspace",
    badge: "Web Hosting",
    title: "Google Workspace",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results",
    icon: <GoogleIcon className="size-5 lg:size-7" />,
    image: "/revamp/home/google.webp",
    buttonText: "Check Plans",
    href: "/google-workspace",
  },
  {
    id: "office-365",
    badge: "Email Solutions",
    title: "Microsoft Office 365",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results",
    icon: <Microsoft365Icon className="size-5 lg:size-7" />,
    image: "/revamp/home/microsoft.webp",
    buttonText: "Check Plans",
    href: "/microsoft-office-365",
  },
  {
    id: "zoho-mail",
    badge: "Email Solutions",
    title: "Zoho Mail",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results",
    icon: <ZohoMailIcon className="size-4 lg:size-6" />,
    image: "/revamp/home/zoho.webp",
    buttonText: "Check Plans",
    href: "/zoho-mail",
  },
  {
    id: "google-workspace-2",
    badge: "Web Hosting",
    title: "Google Workspace",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results",
    icon: <GoogleIcon className="size-5 lg:size-7" />,
    image: "/revamp/home/google.webp",
    buttonText: "Check Plans",
    href: "/google-workspace",
  },
  {
    id: "office-365-2",
    badge: "Email Solutions",
    title: "Microsoft Office 365",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results",
    icon: <Microsoft365Icon className="size-5 lg:size-7" />,
    image: "/revamp/home/microsoft.webp",
    buttonText: "Check Plans",
    href: "/microsoft-office-365",
  },
];

export default function EmailSolutions() {
  return (
    <ScrollFocusSection
      heading="Choose Your Email Solution Plan"
      subheading="Tailored Plans to Elevate and Empower Every Aspect of Your Online Presence"
      items={solutions}
    />
  );
}
