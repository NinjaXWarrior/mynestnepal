import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";

function Blogs() {
  const data = [
    {
      img: "/images/cloud-hosting/azure/blog.png",
      data: "How to host a website? Beginner's guide!",
      description:
        "Know the essential steps required for web hosting, right from domain name to server settings.",
    },
    {
      img: "/images/cloud-hosting/azure/beatstar.png",
      data: "How to host a website? Beginner's guide!",
      description:
        "Know the essential steps required for web hosting, right from domain name to server settings.",
    },
    {
      img: "/images/cloud-hosting/azure/newweb.png",
      data: "How to host a website? Beginner's guide!",
      description:
        "Know the essential steps required for web hosting, right from domain name to server settings.",
    },
  ];
  return (
    <div className="container my-8 flex justify-center">
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center " +
          dmsansfont
        }
      >
        {data.map((item, index) => (
          <div key={index} className="w-11/12 max-w-md my-4">
            <div>
              <Image height={253} width={407} src={item.img} alt="hi" />
            </div>
            <div className="border flex flex-col gap-y-3 px-6 ">
              <h1 className=" text-lg font-medium py-2 text-[#393939] w-5/6  ">
                {item.data}
              </h1>
              <p className=" text-sm text-[#707070] ">{item.description}</p>
              <div className={"py-5 " + dmsansfont}>
                <button className="text-white text-sm px-5 py-2 bg-black hover:scale-[1.03] duration-300 transition-all ease-in-out rounded-md capitalize">
                  Read full blog
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Blogs;
