"use client";
import TabbedFeatureSection from '@/components/reusables/TabbedFeatureSection';

const AI_FEATURES_DATA = [
  {
    id: 1,
    tabTitle: 'AI Agents',
    contentTitle: 'AI for Workflows',
    description: 'Deploy intelligent AI agents that proactively handle customer queries, automate follow-ups, and manage your pipeline without lifting a finger.',
    image: '/revamp/zoho/card.png',
    imageAlt: 'AI Agents for workflow automation'
  },
  {
    id: 2,
    tabTitle: 'MCP Connection',
    contentTitle: 'Model Context Protocol',
    description: 'Connect your business data flawlessly with advanced LLMs. Securely bridge the gap between your workspace operations and intelligent reasoning.',
    image: '/revamp/zoho/card.png',
    imageAlt: 'Model Context Protocol integration'
  },
  {
    id: 3,
    tabTitle: 'Assistive AI',
    contentTitle: 'AI for Emails',
    description: 'Zia can summarize email threads, proofread your drafts, or even generate the entire email for you!',
    image: '/revamp/zoho/card.png',
    imageAlt: 'AI-powered email assistance'
  }
];

export default function MeaningfulAiSection() {
  return (
    <TabbedFeatureSection
      features={AI_FEATURES_DATA}
      sectionTitle="Meaningful AI. Right where you need it."
      sectionSubtitle="Bigin includes a built-in intelligence layer — powered by Zia — that helps your team write better, catch up faster, and let the repetitive work run itself."
      autoplayDuration={5000}
      initialIndex={2}
      bgColor="#042f22"
      cardBgColor="#031d17"
      accentColor="#34d399"
      className="container"
      onTabChange={(index, feature) => {
        console.log('Switched to:', feature.tabTitle);
      }}
    />
  );
}