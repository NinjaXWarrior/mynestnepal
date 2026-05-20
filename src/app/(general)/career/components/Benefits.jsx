import React from "react";
import Image from "next/image";

const benefits = [
  {
    src: "/images/optimized/career/bipl.webp",
    alt: "biplav",

    title: "Innovation",
    description:
      "At Nest Nepal, you’ll drive tech innovation, experiment with new ideas, and help shape the future of Nepal’s technology ecosystem.",
  },
  {
    src: "/images/optimized/career/sub.webp",
    alt: "subashdai",
    title: "Meaningful Work",
    description:
      "Contribute to impactful projects that make a real difference. Every role at Nest Nepal allows you to create technology-driven impact.",
  },
  {
    src: "/images/optimized/career/sur.webp",
    alt: "suraj",
    title: "Community Engagement",
    description:
      "Your work at Nest Nepal contributes to initiatives that positively impact society beyond the workplace.",
  },
  {
    src: "/images/optimized/career/anan.webp",
    alt: "ananta",
    title: "Professional Growth",
    description:
      "Grow your career skills with continuous learning opportunities, mentorship, and exposure to cutting-edge technology solutions at Nest Nepal.",
  },
];

const Benefits = () => {
  return (
    <div className="py-  container mb-10 pb-10 " >
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl  font-semibold! leading-tight">
        Benefits and extras
      </h1>
      <p className="text-sm sm:text-base text-center text-gray-600  mx-auto mt-2 max-w-[719px] mx-auto">
        We believe people grow, develop, and do their best work when they’re challenged and appreciated.
        That’s why we offer:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-[4rem] lg:gap-8 mt-8 md:mt-12">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="bg-white rounded-xl  ">
            <div className="relative rounded-2xl ">
              <Image
                src={benefit.src}
                width={573}
                height={342}
                alt={benefit.alt}
                className=" w-[393px] md:w-[573px] 2xl:w-full h-auto object-contain mr-auto "
              />
            </div>
            <div className="mt-5">
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">
                {benefit.title}
              </h2>
              <p className="text-sm sm:text-[16px] text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefits;
