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
      "Zoom helps organizations improve productivity by reducing communication barriers and simplifying day-to-day workflows. Teams can make faster decisions, stay aligned on priorities, and collaborate more effectively through a unified digital workspace built for modern business operations. ",
    list: [
      'Improve overall productivity across distributed corporate teams. ',
      'Accelerate organizational decision-making using real-time communication tools. ',
      'Improve daily workflows and reduce manual administrative expense. ',
    ],
    image: '/temp/temp5.png',
    tag:"Designed for Modern Communication"
  }

  const second = {
    title: "Flexible Zoom Solutions for Every Organization ",
    content:
      "Zoom provides flexible plans designed to match the needs of startups, SMEs, educational institutions, and enterprise organizations. Choose the right combination of meetings, webinars, phone systems, and collaboration tools while maintaining the flexibility to scale as your business evolves.",
    list: [
      'Select plans based on team size and business requirements',
      'Add users, features, and services as your organization grows',
      'Manage complex licensing allocations across multiple enterprise departments. ',
    ],
    image: '/temp/temp4.png',
    reverse: true,
    tag:"Specialized Solutions for Businesses"
  }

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
            btn_link="/zoom/#plans"
        btnText={cardCommon.btnText}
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
