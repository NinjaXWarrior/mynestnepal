import TabbedFeatureSection from "@/components/reusables/TabbedFeatureSection";

const WIN_TOGETHER_FEATURES = [
  {
    id: 1,
    tabTitle: "Team Collaboration",
    contentTitle: "Collaborate Seamlessly",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Enhance team productivity with integrated tools and real-time collaboration features.",
    image: "/images/optimized/zoho-mail/collaboration.png",
    imageAlt: "Team Collaboration Features",
  },
  {
    id: 2,
    tabTitle: "Smart Inbox",
    contentTitle: "Intelligent Email Management",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Organize your inbox intelligently with AI-powered sorting and prioritization.",
    image: "/images/optimized/zoho-mail/inbox.png",
    imageAlt: "Smart Inbox Features",
  },
  {
    id: 3,
    tabTitle: "Security First",
    contentTitle: "Enterprise-Grade Security",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Protect your business communications with advanced security protocols and encryption.",
    image: "/images/optimized/zoho-mail/security.png",
    imageAlt: "Security Features",
  },
  {
    id: 4,
    tabTitle: "Mobile Access",
    contentTitle: "Work From Anywhere",
    description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Stay connected and productive on the go with powerful mobile applications.",
    image: "/images/optimized/zoho-mail/mobile.png",
    imageAlt: "Mobile Access Features",
  },
];

export default function WinTogether(){
    return (
        <TabbedFeatureSection
            features={WIN_TOGETHER_FEATURES}
            sectionTitle="Win Together with Zoho Mail"
            sectionSubtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover powerful features designed to help your team communicate better and achieve more together."
            autoplayDuration={5000}
            initialIndex={0}
            bgColor="#042f22"
            cardBgColor="#031d17"
            accentColor="#34d399"
            titleColor="text-white"
        />
    )
}