import Image from "next/image";
import Link from "next/link";

const data = [
  {
    title: "Career Growth & Learning",
    src: "/images/optimized/career/career1.webp",
    desc: "We encourage continuous learning with opportunities for skill development, training, and professional advancement.",
  },
  {
    title: "Meaningful Work",
    src: "/images/optimized/career/career2.webp",
    desc: "Contribute to projects that make an impact - from supporting clients to shaping Nepal’s web hosting and tech ecosystem.",
  },
  {
    title: "Collaborative Culture",
    src: "/images/optimized/career/career3.webp",
    desc: "Work in an inclusive, supportive, and teamwork-focused environment where your voice is heard and ideas matter.",
  },
  {
    title: "Flexible Work Environment",
    src: "/images/optimized/career/career4.webp",
    desc: "Enjoy flexible hours and a healthy work-life balance that supports personal and professional well-being.",
  },
  {
    title: "Innovation-Driven Projects",
    src: "/images/optimized/career/career5.webp",
    desc: "Be part of forward-thinking initiatives and cutting-edge solutions in cloud, hosting, and digital services.",
  },
  {
    title: "Recognition & Appreciation",
    src: "/images/optimized/career/career6.webp",
    desc: "We value contributions big and small - celebrating achievements and recognizing effort across the team.",
  },
];

export default function Opening() {
  return (
    <section className="">
      <div className="container  text-center">
        <h2 className="md:text-[48px] text-[28px] font-semibold! mb-1">
          Life at Nest Nepal
        </h2>

        <p className="text-[#1D1E20] max-w-3xl mx-auto mb-12 text-[16px] md:text-base">
          Experience a vibrant work culture at Nest Nepal, where your career flourishes alongside innovative projects and collaborative teams. Discover endless opportunities for personal and professional growth!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {data.map((item, i) => (
            <div key={i} className="  rounded-lg ">
              <Image
                src={item.src}
                width={430}
                height={572}
                alt={item.alt}
                className="w-full h-full object-cover  "
              />
            </div>
          ))}
        </div>
        <Link href={"https://www.instagram.com/nestnepal/"}>
          <button className="border-[1.5px] border-[#3174F0] text-[#007BFF] px-6 py-2 rounded-2xl hover:bg-blue-600 hover:text-white transition duration-300 font-[700]">
            See more on our Instagram
          </button>
        </Link>
      </div>
    </section>
  );
}
