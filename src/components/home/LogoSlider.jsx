import Image from "next/image";

const logos = [
  {
    src: "/images/optimized/trusted/tl1.png",
    alt: "Government of Nepal logo",
  },
  {
    src: "/images/optimized/trusted/tl6.png",
    alt: "CAN logo",
  },
  {
    src: "/images/optimized/trusted/tl33.png",
    alt: "Music Nepal logo",
  },
  {
    src: "/images/optimized/trusted/newtl34.png",
    alt: "Sita Air logo",
  },
  {
    src: "/images/optimized/trusted/tl4.png",
    alt: "Dish Home logo",
  },
  {
    src: "/images/optimized/trusted/tl12.png",
    alt: "IMS Group logo",
  },
  {
    src: "/images/optimized/trusted/tl35.png",
    alt: "Key Stone logo",
  },
  {
    src: "/images/optimized/trusted/tl2.png",
    alt: "Nagarik logo",
  },
];


const LogoSlider = () => {
  return (
    <div className=" container ">
      <div className="py-8 2xl:pb-10 flex justify-center">
        <div className=" w-full">
          <div className="flex items-center justify-center lg:justify-between gap-x-8 gap-y-4 lg:gap-y-8  w-full flex-wrap ">
            {logos.map(({ src, alt, height, width }, idx) => {
              if (idx === 0) {
                return (
                  <div className=" shrink-0 relative " key={src}>
                    <Image
                      width={500}
                      height={500}
                      className=" object-contain w-[20vw]! aspect-video md:w-[15vw]! lg:w-[12vw]! pointer-events-none w-auto "
                      src={src}
                      alt={alt}
                      title={alt}
                      aria-label={alt}
                      loading="lazy"
                    />
                  </div>
                )
              }
              return (
                <div className=" shrink-0 relative " key={src}>
                  <Image
                    width={500}
                    height={500}
                    className=" object-contain w-[20vw]! aspect-video md:w-[15vw]! lg:w-[7vw]! pointer-events-none w-auto "
                    src={src}
                    alt={alt}
                    priority
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoSlider;
