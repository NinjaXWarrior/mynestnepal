import Stats from "@/components/reusables/Stats";

const statsContent = {
  desktop_cover: "/images/optimized/nodejs/stats_cover.webp",
  mobile_cover: "/images/optimized/nodejs/stats_cover_mobile.webp",
  gradient: "bg-gradient-to-r from-blue-900 to-blue-700",
};

const AboutStats = () => {
  return (
    <div>
      <Stats {...statsContent} />
    </div>
  );
};

export default AboutStats;
