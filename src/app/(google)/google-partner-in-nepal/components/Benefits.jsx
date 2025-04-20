import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Benefits = () => {
  const services = [
    {
      title: "Drive Digital Transformation",
      description:
        "Cloud-based storage service for storing, accessing, and sharing files seamlessly across devices.",
      image: "/images/google-partner/ben1.png",
      bgtop: "bg-[#F1F1F1]",
      bgbottom: "bg-[#ABABAB40]",
    },
    {
      title: "Custom Cloud Solutions",
      description:
        "Collaborative document editor enabling real-time editing, commenting, and version history tracking.",
      image: "/images/google-partner/ben2.png",
      bgtop: "bg-[#E8F0FE]",
      bgbottom: "bg-[#A6C7FF40]",
    },
    {
      title: "Foster Innovation and Growth",
      description:
        "Calendar application for scheduling various events, appointments, and sharing schedules with your team.",
      image: "/images/google-partner/ben3.png",
      bgtop: "bg-[#FAFAFA]",
      bgbottom: "bg-[#CFCFCF40]",
    },
    {
      title: "Expert Support and Strategic Guidance",
      description:
        "Online spreadsheet tool for creating, editing, and collaborating on spreadsheets in real-time.",
      image: "/images/google-partner/ben4.png",
      bgtop: "bg-[#F1F1F1]",
      bgbottom: "bg-[#EAEAEA]",
    },
    {
      title: "Unmatched Security and Reliability",
      description:
        "Presentation software facilitating collaborative creation and editing of slideshows.",
      image: "/images/google-partner/ben5.png",
      bgtop: "bg-[#FFF2CD]",
      bgbottom: "bg-[#FFF4D4]",
    },
    {
      title: "Efficient Cost Optimization",
      description:
        "Messaging and collaboration platform integrated with Google Workspace for real-time communication.",
      image: "/images/google-partner/ben6.png",
      bgtop: "bg-[#FAFAFA]",
      bgbottom: "bg-[#F3F3F3]",
    },
  ];

  return (
    <div className="container py-12">
      <div>
        <p className={"font-[700] text-3xl md:text-4xl leading-[40px] lg:leading-[50px] text-center text-[#242424] "+ montserratfont}>
          Benefits of Using Nest Nepal’s Cloud Services
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 z-[2] bg-[#FFFFFFE5] pt-12">
        {services.map((service, index) => (
          <div
            key={index}
            className="z-[1] border-[1.06px] border-[#E9E9E9] shadow-[0px_0px_38.4px_2.88px_#F2F2F2] pl-8 py-6 pr-2 rounded-2xl hover:scale-[1.03] transition-all duration-300 ease-in-out"
          >
            <div
              className={`h-14 w-14 rounded-xl ${service.bgtop} relative flex justify-center items-center`}
              style={{
                boxShadow: `
      0px 13.73px 13.73px -5.15px rgba(0, 0, 0, 0.08),
      0px 3.14px 3.14px -3.43px rgba(0, 0, 0, 0.19),
      0px 0.83px 0.83px -1.72px rgba(0, 0, 0, 0.22)`,
              }}
            >
              <Image
                src={service.image}
                height={38}
                width={38}
                alt={service.title}
              />
              <div
                className={`h-14 w-14 rounded-xl ${service.bgbottom} absolute -bottom-3 -right-3 z-[-1]`}
              ></div>
            </div>

            <p className={"font-[500] text-lg  leading-8 text-black pt-6 pb-4 "+ poppinsfont}>
              {service.title}
            </p>
            <p className={"font-[300] text-sm leading-6 text-[#393939] max-w-[336px] "+ dmsansfont}>
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefits;
