import Image from "next/image";

export default function WhyWork() {
    return (
        <div className="py-12 container flex flex-col justify-center items-center"
            style={{
                borderRadius: "16px",
                background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)"
            }}
        >

            <h2 className="text-white!">Why Work With Nest Nepal ?</h2>
            <p className="sm:text-xl text-white max-w-5xl mx-auto text-center mt-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit corrupti accusamus ullam molestiae deleniti repellat velit maxime cupiditate modi voluptate.</p>

            <div className="mt-9 grid md:grid-cols-2 gap-10 p-6 lg:grid-cols-3">
                {DATA.map((items, idx)=>(
                    <div className="bg-white p-4 xl:p-6 rounded-2xl">
                        <h3 className="text-2xl font-semibold">{items.title}</h3>
                        <p className="text-lg mt-2 mb-8">{items.description}</p>
                        <Image
                        src={items.imageSrc}
                        alt={items.altText}
                        height={400}
                        width={600}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}



const DATA = [
  {
    title: "Free Migration",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "NVMe SSD, Free SSL",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "Local Payment",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },

];