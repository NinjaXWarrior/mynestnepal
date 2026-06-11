"use client"
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * ExpandingCardsSection
 *
 * Props:
 * ──────────────────────────────────────────────────────────────────
 * heading         {string}   Main heading text (plain, no JSX)
 * headingHighlight {string}  Part of heading to highlight (must appear in heading)
 * subheading      {string}   Paragraph below the heading
 *
 * highlightColor  {string}   CSS color for the highlighted heading word  (default: #F18C46)
 * accentColor     {string}   Primary accent (buttons, progress bar, links)  (default: #E07A43)
 * accentHover     {string}   Hover shade of accentColor                     (default: #c96935)
 * cardBgFrom      {string}   Collapsed card gradient start color            (default: #FCD152)
 * cardBgTo        {string}   Collapsed card gradient end color              (default: #F47E32)
 * supportBgIcon   {string}   Support icon background color                  (default: #FFF3E9)
 *
 * autoPlayMs      {number}   Milliseconds per slide                         (default: 5000)
 * descDelay       {number}   Ms to wait before fading description in        (default: 300)
 *
 * items           {Array}    Array of card objects:
 *   - id          {string}   Display number / label e.g. "01"
 *   - title       {string}   Card title
 *   - description {string}   Card body text (shown when expanded)
 *   - icon        {string}   Path passed to next/image src
 *
 * supportTitle    {string}   Footer banner heading                          (default: "24/7 support")
 * supportDesc     {string|ReactNode}  Footer banner body text
 * supportLink     {string}   Footer banner anchor href                      (default: "#support")
 * supportLinkText {string}   Footer banner anchor label                     (default: "Support Center")
 * supportIcon     {string}   Footer banner icon src
 * ctaLabel        {string}   Footer CTA button text                         (default: "Learn More")
 * onCtaClick      {function} Footer CTA button onClick handler
 * ──────────────────────────────────────────────────────────────────
 */

const ExpandingCardsSection = ({
  // Content
  heading = 'What are AWS Managed Services?',
  headingHighlight = 'AWS Managed Services?',
  subheading = 'AWS Managed Services is a collection of tools and services related to Amazon Web Services, or AWS.',
  cardClassName = '',
  hoverClassName = '',
  // Colors
  highlightColor = '#F18C46',
  accentColor = '#E07A43',
  accentHover = '#c96935',
  cardBgFrom = '#FCD152',
  cardBgTo = '#F47E32',
  supportBgIcon = '#FFF3E9',

  // Timing
  autoPlayMs = 5000,
  descDelay = 300,

  // Cards data
  items = [
    {
      id: '01',
      title: 'Manage Resources',
      description:
        'Streamline and organize your cloud infrastructure effortlessly with automated provisioning and resource management.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '02',
      title: 'Analyze Data',
      description:
        'Unlock insights from your operational data to optimize performance, reduce costs, and predict future resource needs.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '03',
      title: 'Deploy Applications',
      description:
        'Accelerate deployment cycles with automated pipelines, ensuring secure and compliant application delivery.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '04',
      title: 'Monitor Services',
      description:
        'Users have the ability to create, edit, and delete various cloud resources like virtual machines, storage containers, databases, and similar items.',
      icon: '/images/optimized/aws/setting.svg',
    },
  ],

  // Footer / support banner
  supportTitle = '24/7 support',
  supportDesc = null,
  supportLink = '#support',
  supportLinkText = 'Support Center',
  supportIcon = '/images/optimized/aws/chat.svg',
  ctaLabel = 'Learn More',
  onCtaClick,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleDesc, setVisibleDesc] = useState(0);
  const autoPlayRef = useRef(() => {});

  const handleNext = () =>
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));

  // Delay description fade-in until card has expanded
  useEffect(() => {
    const timer = setTimeout(() => setVisibleDesc(activeIndex), descDelay);
    return () => clearTimeout(timer);
  }, [activeIndex, descDelay]);

  useEffect(() => {
    autoPlayRef.current = handleNext;
  });

  useEffect(() => {
    const interval = setInterval(() => autoPlayRef.current(), autoPlayMs);
    return () => clearInterval(interval);
  }, [activeIndex, autoPlayMs]);

  // Build the heading with the highlighted segment
  const renderHeading = () => {
    if (!headingHighlight || !heading.includes(headingHighlight)) {
      return <h2>{heading}</h2>;
    }
    const [before, after] = heading.split(headingHighlight);
    return (
      <h2>
        {before}
        <span style={{ color: highlightColor }}>{headingHighlight}</span>
        {after}
      </h2>
    );
  };

  // Default support description if none provided
  const defaultSupportDesc = (
    <>
      Get help and advice from our friendly customer support team through email or live chat, or visit our{' '}
      <a
        href={supportLink}
        className="font-medium text-base underline"
        style={{ color: accentColor }}
      >
        {supportLinkText}
      </a>
      .
    </>
  );

  return (
    <div className="flex py-10 flex-col justify-between items-center select-none">
      {/* ── Header ── */}
      <div className="text-center mt-4 mb-10">
        {renderHeading()}
        <p className="text-sm md:text-base text-[#313131] mt-2 max-w-2xl">{subheading}</p>
      </div>

      {/* ── Main Content ── */}
      <div className="w-full container flex flex-col items-center gap-6">
        {/* Cards Row */}
        <div className="flex flex-col lg:flex-row gap-4 w-full h-auto lg:h-[350px]">
          {items.map((service, index) => {
            const isExpanded = index === activeIndex;
            const showDesc = index === visibleDesc && isExpanded;

            const collapsedGradient = `linear-gradient(180deg, ${cardBgFrom} 0%, ${cardBgTo} 100%)`;

            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden cursor-pointer rounded-2xl p-6 flex flex-col justify-between h-[340px] lg:h-full shadow-sm transition-all duration-500 ease-in-out ${
                  isExpanded ? 'bg-white flex-[1.6]' : 'flex-1 ' + cardClassName
                }
                
                `}
              >
                {/* Hover gradient overlay for collapsed cards */}
                {!isExpanded && (
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out rounded-2xl ${hoverClassName}`}
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-between h-full w-full">
                  <div>
                    {/* Icon */}
                    <div
                      className={`w-fit rounded-lg mb-4 transition-all duration-500 ${
                        isExpanded
                          ? 'brightness-100'
                          : 'opacity-70 group-hover:opacity-100 brightness-0'
                      }`}
                    >
                      <Image
                        src={service.icon}
                        alt={`${service.title} icon`}
                        width={35}
                        height={35}
                        className="object-contain"
                      />
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-xl font-bold tracking-tight mb-3 transition-colors duration-500 ${
                        isExpanded
                          ? 'text-[#242424]'
                          : 'text-[#242424] group-hover:text-[#242424]/80'
                      }`}
                    >
                      {service.title}
                    </h3>

                    {/* Description — fixed width prevents reflow jank */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isExpanded ? 'max-h-40' : 'max-h-0'
                      }`}
                    >
                      <p
                        className={`text-gray-600  leading-relaxed w-[95%] transition-opacity duration-300 ${
                          showDesc ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Service Number */}
                  <span
                    className={`text-4xl md:text-5xl mt-12 font-bold tracking-tighter transition-colors duration-500 ${
                      isExpanded ? 'text-gray-900' : 'text-black/20 group-hover:text-black/20'
                    }`}
                  >
                    {service.id}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Progress Indicator ── */}
        <div className="w-full hidden lg:flex bg-white items-center h-[3px]">
          {items.map((_, index) => {
            const isExpanded = index === activeIndex;
            return (
              <div
                key={index}
                className={`h-full rounded-full relative overflow-hidden transition-all duration-500 ease-in-out ${
                  isExpanded ? 'flex-[1.6]' : 'flex-1'
                } ${
                  index === 0
                    ? 'mr-3'
                    : index === items.length - 1
                    ? 'ml-3'
                    : 'mx-3'
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-full origin-left ${
                    isExpanded
                      ? 'scale-x-100 transition-transform ease-linear'
                      : 'scale-x-0 transition-none'
                  }`}
                  style={{
                    backgroundColor: accentColor,
                    transitionDuration: isExpanded ? `${autoPlayMs}ms` : '0ms',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* ── Navigation Buttons ── */}
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={handlePrev}
            aria-label="Previous service"
            style={{ backgroundColor: accentColor }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = accentHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = accentColor)}
            className="w-10 h-10 flex items-center justify-center rounded-full text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            aria-label="Next service"
            style={{ backgroundColor: accentColor }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = accentHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = accentColor)}
            className="w-10 h-10 flex items-center justify-center rounded-full text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* ── Footer Support Banner ── */}
        <div className="w-full bg-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm border border-gray-50 mt-4 mb-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div
              className="p-3 rounded-full"
              style={{ backgroundColor: supportBgIcon, color: accentColor }}
            >
              <Image
                src={supportIcon}
                alt="support icon"
                width={20}
                height={20}
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="text-[22px] font-bold text-[#2A2A2D]">{supportTitle}</h4>
              <p className="text-base text-[#4F5054] mt-1">
                {supportDesc ?? defaultSupportDesc}
              </p>
            </div>
          </div>
          <button
            onClick={onCtaClick}
            style={{ backgroundColor: accentColor }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = accentHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = accentColor)}
            className="text-white font-medium text-base px-6 py-3 rounded-xl transition-colors shrink-0"
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpandingCardsSection;


/* ─────────────────────────────────────────────────────────────────────────────
   USAGE EXAMPLES
   ─────────────────────────────────────────────────────────────────────────────

  1) Default (AWS theme — identical to original):
     <ExpandingCardsSection />

  2) Custom brand colors:
     <ExpandingCardsSection
       highlightColor="#6366F1"
       accentColor="#6366F1"
       accentHover="#4F46E5"
       cardBgFrom="#A5B4FC"
       cardBgTo="#6366F1"
       supportBgIcon="#EEF2FF"
     />

  3) Fully custom content:
     <ExpandingCardsSection
       heading="Our Core Capabilities"
       headingHighlight="Core Capabilities"
       subheading="Everything your team needs to ship faster."
       items={[
         { id: '01', title: 'Security', description: 'Zero-trust security...', icon: '/icons/shield.svg' },
         { id: '02', title: 'Scaling',  description: 'Auto-scale workloads...', icon: '/icons/bolt.svg' },
       ]}
       supportTitle="Talk to an expert"
       supportDesc="Our engineers are available Mon–Fri, 9am–6pm EST."
       ctaLabel="Book a Call"
       onCtaClick={() => router.push('/contact')}
       autoPlayMs={4000}
     />
   ───────────────────────────────────────────────────────────────────────────── */