import React from 'react'
import SecureSectionReusable from '@/components/reusables/SecureSectionResuable'

export default function GridSections() {
  const cardCommon = {
    link: '#',
    linkShow: false,
    btnShow: true,
    btnText: 'Check Plans',
  }

  const first = {
    title: "Enhance Modern Ways of Working ",
    content:
      "Zoom helps your business run smoothly by removing communication barriers. Your team can make faster decisions and stay updated through one simple, unified communication platform. ",
    list: [
      'Improve overall productivity across distributed corporate teams. ',
      'Accelerate organizational decision-making using real-time communication tools. ',
      'Improve daily workflows and reduce manual administrative expense. ',
    ],
    image: '/revamp/zoom/zoomright.png',
    tag: "Designed for Modern Communication"
  }

  const second = {
    title: "Flexible Zoom Solutions for Every Organization ",
    content:
      "Get flexible Zoom plans built for startups, schools, and large offices. Choose the exact tools you need today and scale your accounts as your team grows. ",
    list: [
      "Select plans based on team size and business requirements",
      "Add users, features, and services as your organization grows",
      "Manage complex licensing allocations across multiple enterprise departments. ",
    ],
    image: "/temp/temp4.png",
    reverse: true,
    tag: "Flexible Tool For Growth",
  };

  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      <SecureSectionReusable
        list={first.list}
        link={cardCommon.link}
        linkShow={cardCommon.linkShow}
        image={first.image}
        title={first.title}
        content={first.content}
        btnShow={cardCommon.btnShow}
        btn_link="https://wa.me/+9779815111199"
        btnText={<div className="flex items-center gap-2">Whatsapp Now <svg xmlns="http://www.w3.org/2000/svg" width="20" height="25" viewBox="0 0 24 24">
          <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28"></path>
        </svg></div>}
        tag={first.tag}

      />

      <SecureSectionReusable
        list={second.list}
        link={cardCommon.link}
        linkShow={cardCommon.linkShow}
        image={second.image}
        title={second.title}
        content={second.content}
        btnShow={cardCommon.btnShow}
        btn_link="/zoom/#plans"
        btnText={cardCommon.btnText}
        tag={second.tag}
        reverse={second.reverse ? "flex-col lg:flex-row-reverse" : undefined}
      />
    </div>
  )
}
