import LeftRight from '@/components/reusables/universal/LeftRight';

const WorkSpace = () => {
  return (
    <div>
      <LeftRight
        title="Simplify Google Workspace Migration "
        image="/revamp/google/workspace.webp"
        alt="Empowering Innovation with Microsoft Azure"
        des="Move your business to Google Workspace without unnecessary effort. Ensure efficient transfer of critical data, minimal operational downtime, and a smooth transition that enables teams to quickly adopt modern tools and workflows."
        buttonName="WhatsApp Now"
        iconColor="blue"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        points={[
          {
            point: "Ensure smooth transition with planned migration process",
          },
          {
            point:
              "Unlock tools like Gmail, Drive, Meet, and Docs to boost collaboration.",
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
