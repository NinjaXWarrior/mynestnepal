import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="mt-8">
      <div className="my-16">
        {/* <div className=" flex justify-center">
          <h2
            className={
              "px-3 py-1 text-[#1818B3] border border-[#1818B3]  text-sm " +
              poppinsfont
            }
          >
            Navigating The Perks
          </h2>
        </div> */}
{/* 
        <h1
          className={
            "font-montserrat font-bold text-4xl py-4 text-center  " +
            montserratfont
          }
        >
          <span className="text-[#1818B3]">Adobe</span> Product with Nest Nepal
        </h1> */}
        {/* <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Simplify your workflow: Connect Adobe with Nest Nepal’s services to
          make teamwork smoother and boost productivity.
        </p> */}
      </div>
      <LeftRight
        title="AWS Optimization for Performance and Cost Efficiency"
        image="/images/aws/leftright.svg"
        alt="Optimized Hosting"
        des="Specialized optimization services to help you realize the full potential of your AWS environment. Our experts ensure that your infrastructure is running more effectively, delivering better performance while minimizing costs."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Streamlined cost-saving strategies, customized to meet your specific needs.",
          },
          {
            point:
              "Accelerate application performance for faster response times.",
          },
          {
            point:
              "Ensure optimal utilization of AWS resources without over provisioning.",
          },
          {
            point: 
            "Receive proactive support, backed by real-time insights, to maintain peak efficiency.",
          },
        ]}
      />
      <RightLeft
        title="Secure, Scalable AWS Solutions for Enterprise Growth"
        image="/images/aws/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Get the feel of AWS with secure and scalable solutions for businesses. We offer solutions for every need, whether it's a fast-growing startup or a well-established enterprise. We have the right tools and the experience to grow with your business."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              " Premium data protection with advanced encryption and compliance features.",
          },
          {
            point:
              " Automatically scale resources to meet the growing demands of your business.",
          },
          {
            point:
              "Leverage AWS's global infrastructure to efficiently serve customers worldwide. ",
          },
          {
            point: "Provisioned setups tailored to your business operations with custom configurations.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
