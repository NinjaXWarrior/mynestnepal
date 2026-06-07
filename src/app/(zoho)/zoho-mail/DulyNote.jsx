import { StickyNote } from 'lucide-react';
import Image from 'next/image';

export default function DulyNoted() {


    return (
        <section className="relative bg-gradient-to-br from-amber-50/40 via-white to-purple-50/40 min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">

            {/* Soft Ambient Background Glows mirroring original visual */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

            <div className="container   mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start relative z-10">

                {/* LEFT COLUMN: HERO TEXT INFO */}
                <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-12">
                    {/* Floating dynamic icon mockup */}
                    <div className="relative inline-block ">
                        <div className="w-14 h-14  rounded-xl  rotate-12 flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="87" height="87" viewBox="0 0 87 87" fill="none" className='drop-shadow-lg drop-shadow-amber-black'>
                                <path d="M54.7557 0.000106947L-0.0117188 31.6201L31.6083 86.3876L86.3757 54.7675L54.7557 0.000106947Z" fill="#F99955" />
                                <path d="M36.0792 62.5088C35.7298 61.9036 35.6351 61.1843 35.816 60.5093C35.9969 59.8343 36.4385 59.2587 37.0437 58.9093L48.4536 52.3218C49.0588 51.9724 49.778 51.8777 50.4531 52.0586C51.1281 52.2394 51.7036 52.6811 52.0531 53.2863C52.4025 53.8915 52.4972 54.6107 52.3163 55.2858C52.1354 55.9608 51.6938 56.5363 51.0886 56.8858L39.6787 63.4733C39.0735 63.8227 38.3542 63.9174 37.6792 63.7365C37.0042 63.5556 36.4286 63.114 36.0792 62.5088Z" fill="white" />
                                <path d="M22.9034 39.689C22.554 39.0837 22.4593 38.3645 22.6402 37.6895C22.8211 37.0144 23.2627 36.4389 23.8679 36.0895L46.6877 22.9145C47.2929 22.5651 48.0121 22.4704 48.6872 22.6512C49.3622 22.8321 49.9377 23.2737 50.2872 23.879C50.6366 24.4842 50.7313 25.2034 50.5504 25.8784C50.3695 26.5535 49.9279 27.129 49.3227 27.4784L26.5029 40.6534C25.8977 41.0029 25.1785 41.0975 24.5034 40.9167C23.8284 40.7358 23.2529 40.2942 22.9034 39.689Z" fill="white" />
                                <path d="M29.4894 51.0989C29.14 50.4937 29.0453 49.7744 29.2261 49.0994C29.407 48.4244 29.8486 47.8488 30.4539 47.4994L53.2736 34.3244C53.8788 33.975 54.5981 33.8803 55.2731 34.0612C55.9481 34.242 56.5237 34.6836 56.8731 35.2889C57.2225 35.8941 57.3172 36.6133 57.1363 37.2884C56.9555 37.9634 56.5138 38.5389 55.9086 38.8883L33.0889 52.0633C32.4836 52.4128 31.7644 52.5075 31.0894 52.3266C30.4143 52.1457 29.8388 51.7041 29.4894 51.0989Z" fill="white" />
                            </svg>
                        </div>
                    </div>

                    <h2 className="text-4xl  lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                        Duly noted
                    </h2>

                    <div className="space-y-4 lg:pl-6 max-w-md  text-[16px] sm:text-base leading-relaxed font-normal">
                        <p>
                            Annotation helps you keep your thoughts in order. Add virtual sticky notes in the color of your choice with the Notes module in Zoho Mail.
                        </p>
                        <p className=" text-sm sm:text-[16px]">
                            Add a note manually, or select a piece of text from an email to create a new note containing the selected text.
                        </p>
                    </div>
                </div>

                {/* RIGHT COLUMN: STICKY NOTES INTERACTIVE MOCKUP VIEW */}
                <div className="lg:col-span-7 bg-black aspect-square grid grid-cols-1 sm:grid-cols-2 gap-6 relative w-full">
                    <Image
                        src="/revamp/zoho/zc-notes-img.gif"
                        alt="Data Strategy Visualization"
                        fill
                    />

                </div>

            </div>
        </section>
    );
}