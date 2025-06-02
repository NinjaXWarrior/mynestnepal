"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const AWSProduct = () => {
  const awsProducts = [
    {
      id: 1,
      title: "Amazon EC2",
      description:
        "Launch flexible virtual machines to run apps, host sites, or process data.",
      imageSrc: "/images/optimized/aws/grid11.png",
 
    },
    {
      id: 2,
      title: "Amazon VPC",
      description:
        "Create a private, secure cloud network with customizable IP ranges and firewall settings.",
      imageSrc: "/images/optimized/aws/grid12.png",
    },
    {
      id: 3,
      title: "Elastic Beanstalk",
      description:
        "Deploy web apps easily, upload your code and AWS automates scaling and monitoring.",
      imageSrc: "/images/optimized/aws/grid13.png",

    },
    {
      id: 4,
      title: "Amazon S3",
      description:
        "Store and access unlimited data anytime. Ideal for backups and file storage.",
      imageSrc: "/images/optimized/aws/grid14.png",

    },
    {
      id: 5,
      title: "AWS Lambda",
      description:
        "Run code without managing servers. Pay only when your code executes, no setup hassles.",
      imageSrc: "/images/optimized/aws/grid15.png",
    },
    {
      id: 6,
      title: "Amazon RDS",
      description:
        "Simplify database management with AWS handling backups and maintenance for you.",
      imageSrc: "/images/optimized/aws/grid16.png",
    },
  ];

  return (
    <div className="container py-12">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>Access the Full Range of AWS Products</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-5 " +
            poppinsfont
          }
        >
          Supercharge your Amazon Cloud Experience — now just a click away!
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {awsProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-[0px_4px_21px_2px_#00000014;] flex flex-col justify-between items-center text-center hover:scale-[1.03] transition-all duration-300 ease-in-out"
          >
            <div>
              <Image
                width={400}
                height={232}
                src={product.imageSrc}
                alt={product.title}
              />
            </div>
            <div className="p-6">
              <p
                className={"font-[600] text-lg sm:text-xl leading-[130%] " + poppinsfont}
              >
                {product.title}
              </p>
              <p
                className={
                  "max-w-[341px] font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 " +
                  dmsansfont
                }
              >
                {product.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AWSProduct;
