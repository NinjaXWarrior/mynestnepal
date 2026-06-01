import Image from "next/image";

export default function FloatingIcon({
  src,
  alt = "",
  config,
  hoverScale = "hover:scale-110",
  shadow = "drop-shadow-lg",
}) {
  return (
    <div
      className={`absolute transition-transform duration-300 ${config.position} ${config.size} ${hoverScale} ${shadow}`}
    >
      <Image src={src} alt={alt} fill className="object-contain" />
    </div>
  );
}
