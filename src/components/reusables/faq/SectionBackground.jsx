import Image from "next/image";

const SectionBackground = ({ background }) => {
  if (!background) {
    return (
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)" }}
      />
    );
  }

  if (background.type === "custom") return background.element;

  if (background.type === "image") {
    return (
      <div className="absolute inset-0">
        <Image
          src={background.src}
          alt="Section background"
          fill
          className="object-cover object-top"
          priority
        />
        {background.overlay !== false && (
          <div className="absolute inset-0" style={{ background: background.overlay }} />
        )}
      </div>
    );
  }

  if (background.type === "gradient" || background.type === "solid") {
    return <div className="absolute inset-0" style={{ background: background.value }} />;
  }

  return null;
};

export default SectionBackground;
