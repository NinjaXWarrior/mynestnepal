"use client";

import Image from "next/image";
import FeatureCarousel from "../reusables/FeatureCarousal";
import homeData from "../../data/home.json";

const renderTitle = (title) =>
  title.split("\n").map((line, idx) => (idx === 0 ? line : [<br key={idx} />, line]));

const WhyWork = () => {
  const featuresData = {
    title: <>{renderTitle(homeData.why.title)}</>,
    subtitle: homeData.why.subtitle,
    bgImage: homeData.why.bgImage,
    features: homeData.why.features.map((f) => ({
      ...f,
      icon: (
        <Image
          src={f.icon}
          alt={f.title}
          width={28}
          height={28}
          className="h-7 w-7 object-contain brightness-0 invert"
        />
      ),
    })),
  };

  return (
    <div>
      <FeatureCarousel {...featuresData} />
    </div>
  );
};

export default WhyWork;