import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function Workspace() {
   const whatsappIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24" // Matches the internal path scale
      className="shrink-0"
    >
      <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" />
    </svg>
  );
   const whatsappIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24" // Matches the internal path scale
      className="shrink-0"
    >
      <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" />
    </svg>
  );
  return (
    <section>
      {/* circular gradient in the background */}
      <div className="absolute left-box translate-y-[80%] -z-10"></div>
      <div className="absolute left-box right-0 translate-y-[80%] -z-10"></div>

      {/* Main Content */}
      <div className="my-12">
        <RightLeft
          title="Why Businesses Are Moving to AWS"
          image="/revamp/aws/aws-partner-rightleft.webp"
          alt="Why Businesses Are Moving to AWS"
          des="Traditional servers are expensive, hard to scale, and break down when you need them most. AWS replaces all of that with cloud infrastructure that grows with your business. Pay only for what you use, access your data from anywhere, and never worry about hardware failing again."
          buttonName="Whatsapp Now"
        buttonIcon={whatsappIcon}

          buttonBg="bg-[#F18C46] hover:bg-[#F18C46]"
          buttonName="Whatsapp Now"
        buttonIcon={whatsappIcon}

          buttonBg="bg-[#F18C46] hover:bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Modern Business Infrastructure"
          subtitleClass="text-[#F18C46]"
          subtitleClass="text-[#F18C46]"
          points={[
            {
              point: "Pay only for what you use, no upfront hardware costs",
            },
            {
              point: "Scale up or down instantly as your business grows",
            },
            {
              point: "Access your data and applications from anywhere",
            },
          ]}
        />
        <LeftRight
          title="Complete AWS Support from a Local Partner"
          image="/revamp/aws/aws-partner-leftright.webp"
          alt="Complete AWS Support from a Local Partner"
          des="AWS is powerful, but setting it up correctly takes expertise. Nest Nepal handles everything for you, from choosing the right services to migrating your data and managing ongoing costs. We are your local AWS partner, so you get help in your time zone without the usual headaches."
          buttonName="View Plans"
          buttonBg="bg-[#F18C46] hover:bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Expert Cloud Guidance"
          subtitleClass="text-[#F18C46]"
          subtitleClass="text-[#F18C46]"
          points={[
            {
              point: "Full migration support from start to finish",
            },
            {
              point: "Cost optimization so you never overpay",
            },
            {
              point: "Local support in Nepali time zone, every step of the way",
            },
          ]}
        />
      </div>
    </section>
  );
}

export default Workspace;
