import LeftRight from '@/components/reusables/universal/LeftRight';

const WorkSpace = () => {
  return (
    <div>
      <LeftRight
        title="Simplify Google Workspace Migration"
        image="/revamp/google/workspace.webp"
        alt="Simplify Google Workspace Migration"
        des="Ensure efficient transfer of critical data, minimal operational downtime, and a smooth transition that enables teams to quickly adopt modern tools and workflows."
        buttonName="WhatsApp Now"
        subtitle="Smooth Business Transition"
        iconColor="blue"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        points={[
          {
            point: "Ensure smooth transition with planned migration process",
          },
          {
            point: "Reduce downtime during complete system migration",
          },
          {
            point: "Enable faster employee onboarding after migration",
          },
        ]}
      />
    </div>
  );
}

export default WorkSpace
