import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Talk to Your Code Naturally"
        image="/images/optimized/copilot/leftright.png"
        alt="Optimized Hosting"
        des="Let your ideas flow. Copilot turns plain English into production-ready code."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Say It. Code It."
        points={[
          {
            point:
              "Skip the syntax struggle — describe what you need, and Copilot writes the code.",
          },
          {
            point: "Get smart, real-time suggestions tailored to your context.",
          },
          {
            point:
              "Seamless integration with IDEs like VS Code and Visual Studio.",
          },
          {
            point:
              "Focus on logic and creativity while Copilot handles the repetitive stuff.",
          },
        ]}
      />
      <RightLeft
        title="Let AI Do the Heavy Lifting"
        image="/images/optimized/copilot/rightleftt.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Stay focused. Copilot automates the tedious parts of coding so you can build faster."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Code Smart, Not Hard."
        points={[
          {
            point: "Real-time suggestions that speed up your development flow.",
          },
          {
            point: "Instantly spot bugs with built-in error detection.",
          },
          {
            point: "Write cleaner code with context-aware guidance.",
          },
          {
            point: "Spend less time debugging and more time building.",
          },
        ]}
      />
      <LeftRight
        title="Code Together, Smarter & Safer"
        image="/images/optimized/copilot/leftright1.png"
        alt="Optimized Hosting"
        des="Work better as a team. Copilot powers secure, seamless collaboration across your entire workflow."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Collaborate Without the Chaos."
        points={[
          {
            point: "Collaborate in real time with shared coding environments.",
          },
          {
            point: "Get synced suggestions that adapt to team workflows.",
          },
          {
            point:
              "Stay protected with enterprise-level security from Microsoft.",
          },
          {
            point:
              "Code confidently knowing your data is safe and performance stays top-tier.",
          },
        ]}
      />
      <RightLeft
        title="Write. Refactor. Perfect."
        image="/images/optimized/copilot/rightleft1.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Let Copilot clean up the clutter & focus on features while it handles the polish."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="No Fluff, Just Clean Code."
        points={[
          {
            point:
              "Automatically suggest cleaner, more efficient versions of your code.",
          },
          {
            point: "Speed up refactoring while maintaining coding standards.",
          },
          {
            point: "Improve legacy code without starting from scratch.",
          },
          {
            point:
              "Keep your projects elegant, functional, and easy to maintain.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
