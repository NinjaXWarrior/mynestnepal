import Image from "next/image";

const WorkspacePlan = () => {
  return (
    <div className="container mb-12">
      <div
        className={
          "text-center font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:leading-[44px] md:leading-[50.4px] text-[#242424] py-12 max-w-3xl mx-auto "}
      >
        <h2>Advanced Cloud Capabilities </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-rows-2 sm:grid-rows-10 gap-6">
          <div className="sm:row-span-6 relative overflow-hidden flex flex-col justify-between items-center  p-8 rounded-2xl">
            <div className="absolute inset-0">
              <div className="h-full w-full relative">
                <Image
                  src={"/revamp/google/Background.png"}
                  fill
                  alt="bg"
                  className="object-cover"
                />
              </div>
            </div>
            <Image
              src="/revamp/google/one.webp"
              height={450}
              width={350}
              alt="Compliance"
              className="relative"
            />
            <div className="flex relative flex-col justify-center items-center text-center">
              <p
                className={"font-semibold text-lg sm:text-xl py-4 "}
              >
                Built-in Developers Tools
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
          Build, test, and deploy code faster with integrated, high-performance tools designed to simplify your global software development lifecycle.

              </p>
            </div>
          </div>
          <div className="sm:row-span-4 flex flex-col justify-between items-center bg-[#FCE8E6] p-8 rounded-2xl">
            <Image
              src="/revamp/google/three.webp"
              height={350}
              width={300}
              alt="Compliance"
            />
            <div className="flex flex-col justify-between items-center text-center">
              <p
                className={"font-semibold text-lg sm:text-xl py-4 "}
              >
                Secure Infrastructure 
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Protect your valuable business data using enterprise-grade security, automatic rule checking, and strong identity management systems.


              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-rows-2 sm:grid-rows-10 gap-6">
          <div className="sm:row-span-4 flex flex-col justify-between items-center bg-[#FCE8E6] p-8 rounded-2xl">
            <Image
              src="/revamp/google/two.webp"
              height={200}
              width={300}
              alt="Flexible Plans"
              className="lg:scale-110 2xl:scale-125"
            />
            <div className="flex flex-col justify-center items-center text-center">
              <p
                className={"font-semibold text-lg sm:text-xl py-4 "}
              >
                Global Scalability 

              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
Grow your business without technical limits by easily expanding your cloud architecture as your user traffic and operational needs increase

              </p>
            </div>
          </div>
          <div className="sm:row-span-6 flex flex-col py-10 justify-between items-center bg-[#FEF7E0]  rounded-2xl">

            <Image
              src="/revamp/google/four.webp"
              height={1200}
              width={600}
              alt="Security Controls"
              className="w-full object-cover "
            />
            <div className="flex flex-col px-8 justify-center items-center text-center">
              <p
                className={"font-semibold text-lg sm:text-xl py-4 "}
              >
              Automated Workflows 

              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
   
Save time and reduce errors by automating repetitive operational tasks, allowing your core engineering team to focus entirely on innovation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePlan;
