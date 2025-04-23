const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How does Microsoft Copilot help developers?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Microsoft Copilot for developers boosts coding efficiency with AI-powered code suggestions, error detection, and code refactoring support. It can even generate documentation automatically, helping streamline complex workflows.

At Nest Nepal, an official Microsoft Partner in Nepal, we help you integrate and utilize Copilot for work so you can code smarter, not harder."
    }
  },{
    "@type": "Question",
    "name": "What IDEs & tools does Microsoft Copilot support?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Microsoft Copilot is compatible with Visual Studio Code (VS Code), GitHub Codespaces, JetBrains IDEs like IntelliJ IDEA and & PyCharm, and even AI-enabled development environments like Neovim."
    }
  },{
    "@type": "Question",
    "name": "Can Microsoft Copilot replace programmers?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "No, Microsoft Copilot is not designed to replace programmers. Instead, it acts as a coding assistant that helps developers write code faster and more efficiently. Copilot mainly automates repetitive tasks, but the creativity, decision-making, and problem-solving required in programming still need human expertise."
    }
  },{
    "@type": "Question",
    "name": "How does Copilot work with GitHub?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Microsoft Copilot integrates seamlessly with GitHub by directly providing AI-powered code completions and suggestions within GitHub repositories. 

It helps developers by suggesting code snippets based on context. It has autocompleting functions and can generate and review pull requests. It also improves collaboration by enabling more efficient code sharing and version control."
    }
  },{
    "@type": "Question",
    "name": "Can Microsoft Copilot improve team collaboration in development?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Copilot enhances collaboration by providing real-time code suggestions in shared repositories. It can integrate seamlessly with GitHub for version control, & automate documentation."
    }
  },{
    "@type": "Question",
    "name": "Is Microsoft Copilot secure for enterprise development?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Microsoft Copilot follows strict security protocols, including Role-Based Access Control (RBAC) to restrict data exposure, GDPR frameworks for data protection, and AI-driven risk analysis to prevent vulnerabilities."
    }
  },{
    "@type": "Question",
    "name": "Is Microsoft Copilot free for developers?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Microsoft Copilot is not free for all users. It offers a free trial period, but ongoing access to Copilot requires a paid subscription. Prices may vary depending on your team size and usage. 

However, we at Nest Nepal offer affordable pricing plans designed to fit different developer needs, whether you're working individually or with a team."
    }
  },{
    "@type": "Question",
    "name": "How can Nest Nepal help developers integrate Microsoft Copilot?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal offers Copilot setup & configuration for your preferred development environment. We also provide training for developers to maximize AI-assisted coding. There’s also 24/7 expert support to optimize workflows & ensure smooth integration."
    }
  }]
} 
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
