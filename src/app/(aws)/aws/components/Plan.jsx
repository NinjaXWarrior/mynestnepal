import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "AWS",
  topDescription:
    "Get all these features with our Google cloud console services.",
  features: [
    {
      title: "Amazon EC2 ",
      description:
        "Think of it as your virtual computer in the cloud. You can choose the type of virtual machine you need, whether it's for running applications, hosting websites, or processing data. ",
      image: "/images/aws/settings.svg",
    },
    {
      title: "Amazon S3 ",
      description:
        "Imagine it as a limitless storage unit in the cloud. You can store and retrieve any amount of data, from anywhere, at any time. It's perfect for hosting websites, storing backups, or archiving files.",
      image: "/images/aws/backups.svg",
    },
    {
      title: "Amazon RDS ",
      description:
        "Whether you need MySQL, PostgreSQL, or other databases, AWS handles the heavy lifting of database administration, backups, and maintenance.",
      image: "/images/aws/tools.svg",
    },
    {
      title: "Elastic  Beanstalk",
      description:
        "Elastic Beanstalk simplifies the web app deployment. Just upload your code and it automates the entire deployment process, from capacity provisioning, load balancing, auto-scaling, to health monitoring.",
      image: "/images/aws/traffic.svg",
    },
    {
      title: "AWS Lambda",
      description:
        "Picture a service that only charges you when your code runs. With Lambda, you can focus on writing your application code without worrying about provisioning or managing servers.",
      image: "/images/aws/bandwidth.svg",
    },
    {
      title: "Amazon VPC",
      description:
        "It's like having your own private section of the internet within AWS. You can define your own virtual network environment, including IP address ranges, subnets, and security settings.",
      image: "/images/aws/migrations.svg",
    },
  ],
};

const Page = () => {
  return (
    <div>
      <BenefitsReusable
        title={hostingData.topTitle}
        subtitle={hostingData.topDescription}
        features={hostingData.features}
        primaryColor="#F18C46"
        secondaryColor="#f18d4640"
      />
    </div>
  );
};

export default Page;
