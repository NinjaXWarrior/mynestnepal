import Image from "next/image";

const DataCenter = () => {
  return (
    <div className="bg-[#F7F7FF]">
      <div className="container grid md:grid-cols-2 gap-8 md:gap-0 py-8">
        <div className="flex items-center justify-center">
          <Image
            src="/images/optimized/home/dc1.png"
            alt="datacenter"
            width={450}
            height={450}
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2
            className={` max-w-[700px]`}
          >
            The Best Data Center for <br className="hidden lg:block"/> Optimal Hosting Performance
          </h2>
          <div
            className={` text-[#707070] font-[400] text-sm sm:text-lg max-w-[700px] mt-3 sm:mt-4`}
          >
            Enjoy faster load times and a smoother user experience with Nest
            Nepal’s strategically placed global and local data centers. Whether
            you're hosting a personal website or running a business platform,
            selecting a server location closer to your audience ensures low
            latency and high availability.
            <br />
            <br />
            We offer reliable web hosting in Nepal with access to local
            infrastructure, as well as global data centers in the USA, UK,
            Singapore, Canada, and more, so you can deliver the best performance
            no matter where your users are.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCenter;
