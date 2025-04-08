import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title=" AI-Powered Coding with Microsoft Copilot"
        image="/images/copilot/leftright.png"
        alt="Optimized Hosting"
        des="Microsoft Copilot is an AI-powered assistant designed to write, debug, and optimize code faster. With intelligent code suggestions, automated testing, and seamless IDE integration."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Copilot"
        points={[
          {
            point: "Real-time AI-generated suggestions & Smarter Code Completions.",
          },
          {
            point:
              "Seamless Integration with VS Code, JetBrains, GitHub, and more.",
          },
          {
            point: "Detect and fix errors before deployment.",
          },
          
        ]}
      />
      <RightLeft
        title="Smarter Development with AI-Powered Copilot"
        image="/images/copilot/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Microsoft Copilot is the ultimate AI assistant for developers, enabling faster, smarter, and more efficient coding. Copilot integrates with top developer tools to streamline workflows."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Copilot"
        points={[
          {
            point: "Convert plain English into working Python, JavaScript, C++, and more.",
          },
          {
            point:
              "Optimize performance with AI-Driven Code Restructuring.",
          },
          {
            point:
              "Cloud-based security with enterprise-grade compliance.",
          },
        
        ]}
      />
    </div>
  );
}

export default optimize;
