import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const WhatWeDo = () => {
  return (
    <div
      id="benefits"
      className="container mt-24 flex flex-col items-center justify-center"
    >
      <h2 className={"font-[700] text-4xl text-center " + sourceserifprofont}>
        Elevate Your Infrastructure with Key{" "}
        <span className="text-[#F68536]">AWS</span> Products.
      </h2>
      <div
        className={
          "mt-4 text-center max-w-[1000px] text-[#424B57] " + poppinsfont
        }
      >
        Our company excels in delivering comprehensive AWS services, leveraging
        cutting-edge cloud solutions for businesses seeking enhanced
        performance, security, and scalability.
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-12">
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i1.png"
                width={40}
                height={40}
                alt="Amazon EC2"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] " +
                  poppinsfont
                }
              >
                Amazon EC2
              </h3>
              <div
                className={
                  "text-[#393939] font-[500] text-[13px] leading-[24px] " +
                  poppinsfont
                }
              >
                (Elastic Compute Cloud)
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Think of it as your virtual computer in the cloud. You can choose
            the type of virtual machine you need, whether it's for running
            applications, hosting websites, or processing data.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i2.png"
                width={40}
                height={40}
                alt="Amazon S3"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] " +
                  poppinsfont
                }
              >
                Amazon S3
              </h3>
              <div
                className={
                  "text-[#393939] font-[500] text-[13px] leading-[24px] " +
                  poppinsfont
                }
              >
                (Simple Storage Service)
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Imagine it as a limitless storage unit in the cloud. You can store
            and retrieve any amount of data, from anywhere, at any time. It's
            perfect for hosting websites, storing backups, or archiving files.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i3.png"
                width={40}
                height={40}
                alt="Amazon RDS"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] " +
                  poppinsfont
                }
              >
                Amazon RDS
              </h3>
              <div
                className={
                  "text-[#393939] font-[500] text-[13px] leading-[24px] " +
                  poppinsfont
                }
              >
                (Relational Database Service)
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Whether you need MySQL, PostgreSQL, or other databases, AWS handles
            the heavy lifting of database administration, backups, and
            maintenance.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i4.png"
                width={40}
                height={40}
                alt="Elastic Beanstalk"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                Elastic Beanstalk
              </h3>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Elastic Beanstalk simplifies the web app deployment. Just upload
            your code and it automates the entire deployment process, from
            capacity provisioning, load balancing, auto-scaling, to health
            monitoring.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i5.png"
                width={40}
                height={40}
                alt="AWS Lambda"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                AWS Lambda
              </h3>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Picture a service that only charges you when your code runs. With
            Lambda, you can focus on writing your application code without
            worrying about provisioning or managing servers.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/aws/i6.png"
                width={40}
                height={40}
                alt="Amazon VPC"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <h3
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] " +
                  poppinsfont
                }
              >
                Amazon VPC
              </h3>
              <div
                className={
                  "text-[#393939] font-[500] text-[13px] leading-[24px] " +
                  poppinsfont
                }
              >
                (Virtual Private Cloud)
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            It's like having your own private section of the internet within
            AWS. You can define your own virtual network environment, including
            IP address ranges, subnets, and security settings.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
