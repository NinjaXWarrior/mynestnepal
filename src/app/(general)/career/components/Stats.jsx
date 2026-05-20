import Link from "next/link";

export default function Stats() {
  return (
    <section className="relative bg-linear-to-r from-[#3174F0] to-[#1C438A] text-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center py-24 px-6 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Stay Updated on Openings
        </h1>

        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Don’t worry if you don’t see the perfect career opportunity right now.
          Follow Nest Nepal on LinkedIn to stay updated on the latest jobs,
          internships, and vacancies as they go live!
        </p>
        <Link href={"https://np.linkedin.com/company/nestnepalofficial"}>
          <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-blue-100 transition duration-300">
            Follow us on LinkedIn
          </button>
        </Link>
      </div>

      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
}
