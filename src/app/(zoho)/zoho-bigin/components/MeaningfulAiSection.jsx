"use client";
import TabbedFeatureSection from '@/components/reusables/TabbedFeatureSection';

const AI_FEATURES_DATA = [
  {
    id: 1,
    tabTitle: 'AI Agents',
    contentTitle: 'AI for Workflows',
    description: 'Automatically respond to customer inquiries, identify upsell and cross-sell opportunities, and uncover insights from lost deals to improve conversions.',
    image: '/revamp/zoho/card.png',
    imageAlt: 'AI Agents for workflow automation'
  },
  {
    id: 2,
    tabTitle: 'MCP Connections',
    contentTitle: 'Model Context Protocol',
    description: 'Securely link your advanced AI tools like Claude, ChatGPT, Gemini, Cursor, and Windsurf directly to your Bigin sales pipeline databases.',
    image: '/revamp/zoho/card.png',
    imageAlt: 'Model Context Protocol integration'
  },
  {
    id: 3,
    tabTitle: 'Assistive AI',
    contentTitle: 'AI for Emails',
    description: 'Draft clean emails instantly and generate smart summaries of long chat threads or customer records in few seconds.',
    image: '/revamp/zoho/card.png',
    imageAlt: 'AI-powered email assistance'
  }
];

export default function MeaningfulAiSection() {
  return (
    <TabbedFeatureSection
      features={AI_FEATURES_DATA}
      sectionTitle="Smarter AI Automation"
      sectionSubtitle="Bigin includes built-in Zia intelligence that helps your sales team write better emails, summarize conversations, and automate repetitive workflows."
      autoplayDuration={5000}
      initialIndex={2}
      bgColor="#042f22"
      cardBgColor="#031d17"
      accentColor="#34d399"
      className="container"
      onTabChange={(index, feature) => null}
    />
  );
}