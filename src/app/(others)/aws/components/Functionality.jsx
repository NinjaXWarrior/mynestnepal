import Image from "next/image";

const Functionality = () => {
  // items-start keeps the text left-aligned
  const cardStyle = "bg-white p-10 rounded-[32px] flex flex-col items-start shadow-sm border border-gray-100 transition-all hover:shadow-md h-full";
  const titleStyle = "font-bold text-xl md:text-2xl text-[#131619] mb-4 mt-6 leading-tight text-left";
  const descStyle = "text-[#4F5054] text-base leading-relaxed text-left";

  return (
    <section className="bg-[#FFF1E7] py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2>
            What’s So Great About Our AWS Plans?
          </h2>
          <p className="text-[#393939] text-lg opacity-80">
            Enjoy the following features with every AWS plan
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="flex flex-col gap-8">

          {/* Top Row: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className={cardStyle}>
              <div className="relative w-full aspect-[4/3] max-h-[200px]">
                <Image 
                  src="/images/optimized/aws/grid4.png" 
                  alt="Cloud Community" 
                  fill 
                  className="object-contain object-center" // Centered image
                />
              </div>
              <h3 className={titleStyle}>World’s Largest Cloud Community</h3>
              <p className={descStyle}>Tap into a global network of customers, partners, and experts to accelerate your success</p>
            </div>

            {/* Card 2 */}
            <div className={cardStyle}>
              <div className="relative w-full aspect-[4/3] max-h-[200px]">
                <Image 
                  src="/images/optimized/aws/grid2.png" 
                  alt="Expertise" 
                  fill 
                  className="object-contain object-center" 
                />
              </div>
              <h3 className={titleStyle}>Expertise You Can Count On</h3>
              <p className={descStyle}>With unmatched operational expertise and a proven track record, we ensure your business runs smoothly.</p>
            </div>

            {/* Card 3 */}
            <div className={cardStyle}>
              <div className="relative w-full aspect-[4/3] max-h-[200px]">
                <Image 
                  src="/images/optimized/aws/grid3.png" 
                  alt="Transformation" 
                  fill 
                  className="object-contain object-center" 
                />
              </div>
              <h3 className={titleStyle}>Drive Transformation & Innovation</h3>
              <p className={descStyle}>Leverage cutting-edge solutions to accelerate your business growth and stay ahead of the competition.</p>
            </div>
          </div>

          {/* Bottom Row: 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 4 */}
            <div className={cardStyle}>
              <div className="relative w-full h-[240px]">
                <Image 
                  src="/images/optimized/aws/grid1.png" 
                  alt="Security" 
                  fill 
                  className="object-contain object-center" // Centered image
                />
              </div>
              <div className="max-w-md"> 
                <h3 className={titleStyle}>Built-In Security You Can Rely On</h3>
                <p className={descStyle}>Protect your data with industry-leading security, trusted by the world’s most sensitive organizations.</p>
              </div>
            </div>

            {/* Card 5 */}
            <div className={cardStyle}>
              <div className="relative w-full h-[240px]">
                <Image 
                  src="/images/optimized/aws/grid6.png" 
                  alt="Cloud Capabilities" 
                  fill 
                  className="object-contain object-center" 
                />
              </div>
              <div className="max-w-md">
                <h3 className={titleStyle}>Unmatched Cloud Capabilities</h3>
                <p className={descStyle}>Access the widest range of services to build, scale, optimize your applications and turn your ideas into reality.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Functionality;