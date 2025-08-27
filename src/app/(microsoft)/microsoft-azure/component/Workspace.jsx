import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Microsoft Azure Security, Backup & Compliance in Nepal"
        image="/images/optimized/microsoft-azure/leftright.png"
        alt="Microsoft Azure Security, Backup & Compliance in Nepal"
        des="With Microsoft Azure in Nepal, businesses can run sensitive workloads with confidence. Azure provides enterprise-grade security and automated backup solutions, ensuring your data is always safe and compliant with international standards. With Azure, you don’t just get hosting; your business meets global compliance while enjoying 99.9% uptime and bulletproof backup protection."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Say It. Code It."
        points={[
          {
            point:
              "Secure cloud infrastructure with network isolation, encryption, and role-based access.",
          },
          {
            point:
              "Global compliance coverage with over 100+ certifications, making Azure a trusted choice for Nepal.",
          },
          {
            point:
              "Reliable backup & recovery in Nepal, covering VMs, SQL/SAP, on-prem workloads, and VMware.",
          },
          {
            point:
              "Protection from ransomware & accidental deletions, with MFA-secured failover & backups.",
          },
          {
            point:
              "End-to-end governance & monitoring through Microsoft Purview and Defender.",
          },
        ]}
      />
      <RightLeft
        title="Unlock Business Growth with Azure AI in Nepal"
        image="/images/optimized/microsoft-azure/rightleft.png"
        alt="Unlock Business Growth with Azure AI in Nepal"
        des="Azure AI in Nepal helps organizations innovate faster, whether it’s chatbots for customer service, AI agents for fintech automation, or document analysis for education and healthcare. Azure’s AI services are also deeply integrated with Microsoft products, making it easier to use without extra complexity."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Code Smart, Not Hard."
        points={[
          {
            point:
              "Wide model availability in one platform, including foundation, open-source, and industry-specific models.",
          },
          {
            point:
              "Custom AI for businesses with fine-tuning, RAG, and prompt orchestration for localized solutions.",
          },
          {
            point:
              "AI agents to automate workflows in banking, logistics, and government services in Nepal.",
          },
          {
            point:
              "Production-ready AI with safety filters, evaluations, and observability tools.",
          },
          {
            point:
              "Hybrid deployment flexibility with Azure Cloud, on-prem with Arc, or Foundry Local for compliance needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
