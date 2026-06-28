import Image from "next/image";
import { cn } from "@/lib/utils";

const DesktopImagePanel = ({ accordionData, imageBg, imageRefs, imageContainerRef }) => (
  <div className="hidden lg:block relative w-full h-full">
    <div className={cn("absolute inset-0 rounded-2xl overflow-hidden shadow-md", imageBg)}>
      <div ref={imageContainerRef} className="relative w-full h-full rounded-2xl overflow-hidden">
        {accordionData.map((item, index) => (
          <div
            key={index}
            ref={(el) => (imageRefs.current[index] = el)}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="h-full w-full object-cover object-left"
              sizes="50vw"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default DesktopImagePanel;
