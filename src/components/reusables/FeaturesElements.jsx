import Image from "next/image";

const FeaturesElements = ({ badge, items,bgImage = [] }) => {
  return (
    <section className="py-8 lg:py-12"
     style={{
          backgroundImage: `url(${bgImage})`
        }}
    >
      <div className="container">

        {/* Title */}
        <h2 className="text-center font-medium text-[32px] sm:text-[40px] lg:text-[48px] tracking-[-1px] mb-10 lg:mb-14">
          {badge}
        </h2>

        {/* Mobile: image+content stacked per item | Desktop: images row then text row */}
        <div className="flex flex-col gap-8 lg:gap-0">

          {/* Images Row — desktop only */}
          <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#c8d8f8] to-[#a8c4f8] flex items-center justify-center p-3"
              >
                {index < items.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-6">
                    <div className="border-t-2 border-dashed border-blue-400 w-full" />
                  </div>
                )}
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={260}
                  quality={90}
                  className="rounded-xl object-cover w-full h-[240px]"
                />
              </div>
            ))}
          </div>

          {/* Text Row — desktop only */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <h3 className="font-semibold text-[18px] lg:text-[20px] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] lg:text-[16px] text-[#3a3a3a] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: image then content per item */}
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-4 lg:hidden">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#c8d8f8] to-[#a8c4f8] flex items-center justify-center p-3">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={260}
                  quality={90}
                  className="rounded-xl object-cover w-full h-[200px] sm:h-[220px]"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-[18px] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#3a3a3a] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default FeaturesElements;