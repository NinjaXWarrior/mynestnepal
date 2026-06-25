import Image from "next/image";

export default function WhyWork() {
    return (
        <div className="py-12 container flex flex-col justify-center items-center"
            style={{
                borderRadius: "16px",
                background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)"
            }}
        >

            <h2 className="text-white!">Why Choose Nest Nepal for Domain Registration?</h2>
            <p className="sm:text-xl text-white max-w-5xl mx-auto text-center mt-2">Secure your unique web identity with our fast and trusted services.</p>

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
    title: "Instant Activation",
    description:
      "Launch your website name immediately with our fully automated system that activates your new domain instantly. ",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "Local Payment",
    description:
      "Pay for your domain names easily using local payments, including eSewa, Khalti, FonePay, and bank transfer.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "24/7 Local Support",
    description:
      "Get immediate technical help from our friendly local expert support team through a phone call or live chat. ",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },

];