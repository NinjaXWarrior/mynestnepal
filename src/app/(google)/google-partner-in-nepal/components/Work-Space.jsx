import LeftRight from "@/components/reusables/universal/LeftRight";

const WorkSpace = () => {
  return (
    <div>
      <LeftRight
        title="Simplified Migration and Onboarding "
        image="/revamp/google/workspace.webp"
        alt="Simplify Google Workspace Migration"
        des="Ensure efficient transfer of critical data, minimal operational downtime, and a smooth transition that enables teams to quickly adopt modern tools and workflows."
        buttonName="WhatsApp Now"
        subtitle="Smooth Business Transition"
        iconColor="blue"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        points={[
          {
            point:
              "Ensure a smooth transition with our planned migration process.",
          },
          {
            point:
              "Reduce operational downtime during complete system migrations.",
          },
          {
            point: "Enable faster employee onboarding after migration.",
          },
        ]}
      />
    </div>
  );
};

export default WorkSpace;
