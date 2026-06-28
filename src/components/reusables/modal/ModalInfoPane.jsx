"use client";

import { memo } from "react";
import { Award, ShieldCheck, Clock } from "lucide-react";

const INFO_ITEMS = [
  {
    icon: Award,
    title: "Milestones Achieved",
    body: "Established in 2018, we've earned the trust of over 2000+ clients, hosted 5000+ sites, and partnered with 100+ private corporations.",
  },
  {
    icon: ShieldCheck,
    title: "Commitment to Excellence",
    body: "We navigate challenges with unwavering determination, ensuring our continued presence and growth in the industry.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    body: "Round-the-clock customer support ensures your hosting needs are met with reliability and professionalism at any time.",
  },
];

function ModalInfoPane() {
  return (
    <div className="col-span-1 lg:col-span-6 bg-[#1443C3]/30 rounded-xl p-5 sm:p-6 md:p-8 text-white flex flex-col justify-start space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-white!">
          Get a Quotation!
        </h2>
        <p className="text-gray-100 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus unde omnis doloribus sunt repudiandae inventore est ea minima aliquid, at eius et perferendis.
        </p>
      </div>

      <div className="space-y-5 pt-6">
        {INFO_ITEMS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex items-start gap-3.5">
            <div className="p-2 bg-white/10 rounded-lg shrink-0 mt-0.5">
              <Icon size={30} className="text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold tracking-wide">{title}</h4>
              <p className="text-gray-100 mt-0.5 leading-normal">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(ModalInfoPane);
