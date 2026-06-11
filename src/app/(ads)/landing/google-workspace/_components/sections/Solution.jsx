 import Image from "next/image";

export default function Solution() {
  return (
    <section className="bg-white px-4 sm:px-5 py-10 sm:py-12 md:py-16 text-center font-helvetica-display">

      <div className="mb-10 sm:mb-12 max-w-3xl mx-auto ">
        {/* Heading */}
        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold sm:font-medium leading-tight tracking-[-0.015em] text-gray-900 ">
          Built For Every Business Stage,
          <span className="text-blue-500">सानो</span> startup <span className="text-blue-500">देखि</span> large organization
          <span className="text-blue-500"> सबैका लागि</span>
      </p>
        <p className="text-gray-800 mt-4 text-lg">No matter the size, Google Workspace ले तपाईंको business को सबै needs पूरा गर्छ</p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 md:gap-16">

        {/* Card */}
        <div className="flex flex-col items-center text-center ">
          <Image
            src="/ads/sol1.png"
            alt="For enterprise"
            width={370}
            height={40}
            className="w-full sm:w-[280px] md:w-[340px]"
          />
          <h3 className="mt-4 text-lg sm:text-xl font-semibold sm:font-medium text-gray-900 ">
            For enterprise
          </h3>
          <p className="mt-3 text-base text-gray-600 leading-relaxed ">
            Complex teams need simple systems. Google Workspace helps large organizations manage <span className="text-blue-500">communication, collaboration, and security</span> at scale without slowing teams down.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <Image
            src="/ads/sol2.png"
            alt="For small business"
            width={370}
            height={40}
            className="w-full sm:w-[280px] md:w-[340px]"
          />
          <h3 className="mt-4 text-lg sm:text-xl font-semibold sm:font-medium text-gray-900">
            For small business
          </h3>
          <p className="mt-3 text-base text-gray-600 leading-relaxed ">
            Small teams need powerful tools, not complicated software. Google Workspace keeps <span className="text-blue-500">emails, files,</span> and teamwork organized so small businesses can focus on growth, not admin work.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <Image
            src="/ads/sol3.png"
            alt="For new business"
            width={370}
            height={40}
            className="w-full sm:w-[280px] md:w-[340px]"
          />
          <h3 className="mt-4 text-lg sm:text-xl font-semibold sm:font-medium text-gray-900">
            For new business
          </h3>
          <p className="mt-3 text-base text-gray-600 leading-relaxed ">
            Starting the new Businesses means setting the right foundation. With professional email, <span className="text-blue-500">shared files, and collaboration tools</span> , Google Workspace helps new businesses look credible from day one.
          </p>
        </div>

      </div>
    </section>
  );
}
