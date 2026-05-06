import Image from "next/image";

export default function NewWorkspace() {
  const cards = [
    {
      title: "Build together",
      description:
        "Create and edit documents, spreadsheets, and presentations with your team in real time.",
      renderVisual: "/images/optimized/zoho/zohoimg1.png",
    },
    {
      title: "Monitor collaboration",
      description:
        "See when collaborators are viewing a file. The live cursor tagged with their name will appear on the content or cells as they navigate.",
      renderVisual: "/images/optimized/zoho/zohoimg2.png",
    },
    {
      title: "Share without sending emails",
      description:
        "Directly invite collaborators and assign them appropriate access levels. Collaborators can perform actions based on their permissions.",
      renderVisual: "/images/optimized/zoho/zohoimg3.png",
    },
    {
      title: "Post contextual comments",
      description:
        "Highlight specific portions of your content or cells to facilitate contextual commenting and discussions.",
      renderVisual: "/images/optimized/zoho/zohoimg4.png",
    },
    {
      title: "Tag to engage your collaborators",
      description:
        "Tag collaborators in the comments to send them email notifications so they're always in the loop.",
      renderVisual: "/images/optimized/zoho/zohoimg5.png",
    },
    {
      title: "Broadcast your presentation",
      description:
        "Deliver your presentation remotely to audiences anywhere in the world with Show. Encourage questions and meaningful discussions in the chat panel. Share the stage with co-presenters.",
      renderVisual: "/images/optimized/zoho/zohoimg6.png",
    },
  ];

  return (
    <section className="antialiased">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 lg:py-20 bg-gray-50 container">
        <div className="text-center max-w-2xl mx-auto mb-16 ">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-medium text-slate-900 tracking-tight leading-tight mb-2">
            Everyone on the same Page
          </h2>
          <p className="text-[15px] sm:text-[18px] text-slate-600 font-medium">
            Easily track suggestions and revisions for seamless collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {cards.map((card, index) => (
            <div key={index} className="flex  flex-col group">
              <div className="mb-8 bg-[#E4E8ED] p-[30px]  overflow-hidden rounded-3xl transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-transparent group-hover:border-gray-50">
                <Image
                  height={1500}
                  width={1500}
                  src={card.renderVisual}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-1">
                <h3 className="text-[24px] font-bold text-slate-900 mb-1 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-[16px] text-slate-600 leading-[1.6] font-medium">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
