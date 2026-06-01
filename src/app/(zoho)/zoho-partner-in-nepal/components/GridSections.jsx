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
    title: "It’s the Perfect Time to Move Your Business Forward",
    content:
      "Look, we get it. You've probably been burned by slow hosting before. From simple websites to complex online stores, we handle it all. Web hosting, cloud solutions, WordPress sites, VPS setups, reseller packages, whatever your business needs, we've got the tech and the local team to back it up.",
    list: [
      'Fast, reliable hosting',
      'Managed WordPress & eCommerce',
      'Scalable VPS solutions',
      '24/7 Nepali support',
    ],
    image: '/temp/temp5.png',
  }

  const second = {
    title: "It’s the Perfect Time to Move Your Business Forward",
    content:
      "Look, we get it. You've probably been burned by slow hosting before. From simple websites to complex online stores, we handle it all. Web hosting, cloud solutions, WordPress sites, VPS setups, reseller packages, whatever your business needs, we've got the tech and the local team to back it up.",
    list: [
      'Local data centers',
      'Managed migrations',
      'Cost-effective plans',
      'Security & backups',
    ],
    image: '/temp/temp4.png',
    reverse: true,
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
        btn_link="#"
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
        btn_link="#"
        btnText={cardCommon.btnText}
        tag={second.tag}
        reverse={second.reverse ? "flex-col lg:flex-row-reverse" : undefined}
      />
    </div>
  )
}
