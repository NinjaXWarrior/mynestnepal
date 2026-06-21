import Image from "next/image";

const WorkspacePlan = () => {
  return (
    <div className="container mb-12">
      <div
        className={
          "text-center font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:leading-[44px] md:leading-[50.4px] text-[#242424] py-12 max-w-3xl mx-auto "
        }
      >
        <h2>What’s So Great about Google Cloud Console?</h2>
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
                Smart Calendar & Scheduling Tools
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Simplify meetings with smart scheduling, shared calendars, and seamless team coordination.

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
                Enterprise-Grade Security & Compliance
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Advanced protection with GDPR, ISO 27001, HIPAA, and enterprise security compliance support.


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
                Flexible Plans for Every Business

              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Scalable Google Workspace plans in Nepal for startups, teams, and growing businesses.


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
                Advanced Admin Controls & User Management

              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Manage users, permissions, devices, and security settings from one powerful admin dashboard.

              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePlan;
