import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function Workspace() {
  return (
    <section>
      {/* circular gradient in the background */}
      <div className="absolute left-box translate-y-[80%] -z-10"></div>
      <div className="absolute left-box right-0 translate-y-[80%] -z-10"></div>

      {/* Main Content */}
      <div className="my-12">
        <RightLeft
          title="Secure, Scalable AWS Solutions for Enterprise Growth"
          image="/revamp/aws/aws-partner-rightleft.webp"
          alt="Secure, Scalable AWS Solutions for Enterprise Growth"
          des="Get the feel of AWS with secure and scalable solutions for businesses. We offer solutions for every need, whether it's a fast-growing startup or a well-established enterprise. We have the right tools and the experience to grow with your business."
          buttonName="Get Started"
          buttonBg="bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Scalable and Flexible Infrastructure"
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
              point:
                "Provisioned setups tailored to your business operations with custom configurations.",
            },
          ]}
        />
        <LeftRight
          title="AWS Optimization for Performance and Cost Efficiency"
          image="/revamp/aws/aws-partner-leftright.webp"
          alt="AWS Optimization for Performance and Cost Efficiency"
          des="Specialized optimization services to help you realize the full potential of your AWS environment. Our experts ensure that your infrastructure is running more effectively, delivering better performance while minimizing costs."
          buttonName="Get Started"
          buttonBg="bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Secure and Compliant Solutions"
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
      </div>
    </section>
  );
}

export default Workspace;
