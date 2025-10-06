import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function Workspace() {
  return (
    <div className="my-12">
      <LeftRight
        title="Cloud hosting that's Scalable and Reliable"
        image="/images/optimized/cloud-hosting/leftright.png"
        alt="Cloud hosting that's Scalable and Reliable"
        des="Experience scalable cloud hosting with high performance and reliability. Handle traffic spikes seamlessly with automatic resource scaling. Stay protected with advanced encryption, daily backups, and robust security."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Effortless Scalability and Security"
        points={[
          {
            point:
              "Scale your website flexibly with any of the cloud hosting plans.",
          },
          {
            point:
              "High availability, coupled with automatic resource scaling during traffic spikes.",
          },
          {
            point:
              "Your data is secured with in-flight encryption, security features, and daily backups.",
          },
          {
            point: "One-Click Installations for Cloud Applications",
          },
        ]}
      />
      <RightLeft
        title="High-Performance Cloud Hosting for Your Website"
        image="/images/optimized/cloud-hosting/rightleft.png"
        alt="High-Performance Cloud Hosting for Your Website"
        des="Supercharge your website via Next-Gen Cloud Infrastructure. Our  powerful servers ensure  minimum latency, support for high-traffic, and flexibility under any environment to grow with requirements."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Next-Gen Cloud Infrastructure"
        points={[
          {
            point:
              "Maximize your website speed and responsiveness through cloud infrastructure.",
          },
          {
            point:
              "Powerful cloud server with blazingly fast speed  and  minimal latency.",
          },
          {
            point:
              "Capacity for high-traffic, resource-intensive applications to operate smoothly.",
          },
          {
            point:
              "Flexible hosting environment that will grow with your requirements.",
          },
        ]}
      />
    </div>
  );
}

export default Workspace;
