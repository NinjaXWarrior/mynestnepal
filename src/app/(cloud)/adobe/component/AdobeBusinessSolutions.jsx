import Image from "next/image";
import Link from "next/link";

const solutions = [
  {
    id: "acrobat-pro",
    title: "Acrobat Pro - Professional PDF Solutions in Nepal",
    description:
      "Create, edit, review, convert, and securely sign PDFs with Adobe Acrobat Pro. Streamline your document workflows with advanced tools for e-signatures, collaboration, and cloud storage perfect for businesses in Nepal looking for reliable PDF management solutions.",
    learnMoreHref: "https://nestnepal.com/blog/",
    bg: "bg-[#1B2A4A]",
    textColor: "text-white",
    image: "/images/optimized/adobe/Container.png",
    imageAlt: "Acrobat Pro - Professional PDF Solutions in Nepal",
  },
  {
    id: "photoshop-pro",
    title: "Photoshop Pro - Advanced Image Editing Software in Nepal",
    description:
      "Transform your creativity with Adobe Photoshop Pro, the industry-leading image editing tool. Combine, retouch, enhance, and remix photos with precision using AI-powered features ideal for designers, photographers, and digital creators in Nepal.",
    learnMoreHref: "https://nestnepal.com/blog/",
    bg: "bg-[#3B2A1A]",
    textColor: "text-white",
    image: "/images/optimized/adobe/container2.png",
    imageAlt: "Photoshop Pro - Advanced Image Editing Software in Nepal",
  },
  {
    id: "premiere-pro",
    title: "Premiere Pro - Professional Video Editing in Nepal",
    description:
      "Edit, trim, and produce high-quality videos with Adobe Premiere Pro. From social media content to cinematic productions, this powerful video editing software helps creators in Nepal deliver stunning visuals with speed and precision.",
    learnMoreHref: "#",
    bg: "bg-[#5B2D6E]",
    textColor: "text-white",
    image: "/images/optimized/adobe/container3.png",
    imageAlt: "Premiere Pro - Professional Video Editing in Nepal",
  },
  {
    id: "illustrator-pro",
    title: "Adobe Illustrator Pro - Vector Design Software in Nepal",
    description:
      "Create logos, icons, illustrations, and scalable graphics with Adobe Illustrator Pro. Perfect for branding and digital design, this vector-based software empowers creative professionals in Nepal to produce sharp and impactful visuals.",
    learnMoreHref: "https://nestnepal.com/blog/",
    bg: "bg-[#0D3B5E]",
    textColor: "text-white",
    image: "/images/optimized/adobe/container4.png",
    imageAlt: "Adobe Illustrator Pro - Vector Design Software in Nepal",
  },
  {
    id: "indesign-pro",
    title: "Adobe InDesign Pro - Layout & Publishing Solutions in Nepal",
    description:
      "Design professional layouts for brochures, magazines, ebooks, and marketing materials with Adobe InDesign Pro. Bring your ideas to life with precision publishing tools tailored for businesses and designers in Nepal.",
    learnMoreHref: "#",
    bg: "bg-[#1A4A4A]",
    textColor: "text-white",
    image: "/images/optimized/adobe/container5.png",
    imageAlt: "Adobe InDesign Pro - Layout & Publishing Solutions in Nepal",
  },
  {
    id: "creative-cloud",
    title: "Adobe Creative Cloud - All-in-One Creative Solutions in Nepal",
    description:
      "Get access to the full suite of Adobe Creative Cloud apps including Photoshop, Illustrator, Premiere Pro, After Effects, and more. Enjoy seamless integration, cloud storage, and collaboration tools making it the ultimate creative toolkit for individuals and businesses in Nepal.",
    learnMoreHref: "https://nestnepal.com/blog/",
    bg: "bg-[#FFF8F0]",
    textColor: "text-black",
    image: "/images/optimized/adobe/container6.png",
    imageAlt: "Adobe Creative Cloud - All-in-One Creative Solutions in Nepal",
    dark: false,
  },
];

function LearnMoreButton({ href, dark = true }) {
  return (
    <Link
      href={href}
      className={`
        inline-flex items-center px-4 py-1.5 md:py-2 text-[10px] md:text-[16px] rounded-full border text-sm font-medium transition-all duration-200
        ${dark
          ? "border-white text-white hover:bg-white hover:text-black"
          : "border-black text-black hover:bg-black hover:text-white"
        }
      `}
    >
      Learn more
    </Link>
  );
}

function SolutionCard({ solution }) {
  const isDark = solution.dark !== false;

  return (
    <div className="p-5 md:p-8 lg:p-10 z-10 relative min-h-[250px] md:min-h-[384px] rounded-xl">
      {" "}
      <Image
        src={solution.image}
        alt={solution.imageAlt}
        fill
        className="object-cover h-full rounded-xl brightness-85 "
      />
      <div className=" relative z-[2]">
        <h3
          className={` text-[16px] md:text-xl font-bold leading-snug mb-3 ${solution.textColor}`}
        >
          {solution.title}
        </h3>
        <p className={`text-[11px] sm:text-sm leading-[18px] md:leading-relaxed mb-3.5 md:mb-5 tracking-[0.6px] font-[400] ${solution.textColor}`}>
          {solution.description}
        </p>
        <LearnMoreButton href={solution.learnMoreHref} dark={isDark} />
      </div>
    </div>
  );
}

export default function AdobeBusinessSolutions() {
  return (
    <section className="w-full bg-white   ">
      <div className=" mx-auto ">
        {/* Heading */}
        <div className="text-left md:text-center mb-[3rem] md:mb-[4rem] consistent">
          <h2 className="heading2 mb-4 max-w-5xl mx-auto">
            Explore our most popular apps for creating anything you can imagine.

          </h2>
          <p className="text-[#212121] paragraph max-w-3xl mx-auto">
            Unleash Your Creativity with Our Top-Rated Products
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 consistent">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </div>
    </section>
  );
}
