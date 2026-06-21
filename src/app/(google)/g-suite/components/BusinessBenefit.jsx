import React from 'react';
import { Mail, ListTodo, MonitorSmartphone, ShieldCheck, UserPlus, ArrowLeftRight } from 'lucide-react';

export default function BusinessBenefits() {
    const benefits = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="43" viewBox="0 0 44 43" fill="none">
                <g clip-path="url(#clip0_58966_105064)">
                    <path d="M43.7546 21.5053C43.7546 9.62499 34.1238 -0.00585938 22.2435 -0.00585938C10.3633 -0.00585938 0.732422 9.62499 0.732422 21.5053C0.732422 33.3855 10.3633 43.0164 22.2435 43.0164C34.1238 43.0164 43.7546 33.3855 43.7546 21.5053Z" fill="#1A73E8" />
                    <path d="M32.0224 15.6391C32.0224 14.5636 31.1424 13.6836 30.0668 13.6836H14.4224C13.3468 13.6836 12.4668 14.5636 12.4668 15.6391V27.3725C12.4668 28.448 13.3468 29.328 14.4224 29.328H30.0668C31.1424 29.328 32.0224 28.448 32.0224 27.3725V15.6391ZM30.0668 15.6391L22.2446 20.528L14.4224 15.6391H30.0668ZM30.0668 27.3725H14.4224V17.5947L22.2446 22.4836L30.0668 17.5947V27.3725Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105064">
                        <rect width="44" height="43.0222" fill="white" transform="translate(0 -0.00585938)" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Take Gmail to work",
            description: (
                <>
                    Stand out to customers with a <span className="text-[#1a73e8] hover:underline cursor-pointer">business email</span> address and have Gemini help manage your inbox, get answers, and more.
                </>
            ),
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <g clip-path="url(#clip0_58966_105075)">
                    <path d="M44 22C44 9.84974 34.1503 0 22 0C9.84974 0 0 9.84974 0 22C0 34.1503 9.84974 44 22 44C34.1503 44 44 34.1503 44 22Z" fill="#1A73E8" />
                    <path d="M12 30H32V26H12V30ZM14 27H16V29H14V27ZM12 14V18H32V14H12ZM16 17H14V15H16V17ZM12 24H32V20H12V24ZM14 21H16V23H14V21Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105075">
                        <rect width="44" height="44" fill="white" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Personalized AI built into Workspace apps",
            description: (
                <>
                    Get things done with <span className="text-[#1a73e8] hover:underline cursor-pointer">AI</span> that brings the context of your work from Gmail, Docs, Sheets, and Meet.
                </>
            ),
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <g clip-path="url(#clip0_58966_105084)">
                    <path d="M44 22C44 9.84974 34.1503 0 22 0C9.84974 0 0 9.84974 0 22C0 34.1503 9.84974 44 22 44C34.1503 44 44 34.1503 44 22Z" fill="#1A73E8" />
                    <path d="M14 16H32V14H14C12.9 14 12 14.9 12 16V27H10V30H24V27H14V16ZM33 18H27C26.45 18 26 18.45 26 19V29C26 29.55 26.45 30 27 30H33C33.55 30 34 29.55 34 29V19C34 18.45 33.55 18 33 18ZM32 27H28V20H32V27Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105084">
                        <rect width="44" height="44" fill="white" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Work from anywhere",
            description: (
                <>
                    Collaborate on <span className="text-[#1a73e8] hover:underline cursor-pointer">documents</span>, <span className="text-[#1a73e8] hover:underline cursor-pointer">spreadsheets</span>, and <span className="text-[#1a73e8] hover:underline cursor-pointer">presentations</span> across devices. <span className="text-[#1a73e8] hover:underline cursor-pointer">Real-time co-editing</span> helps you get to the final version faster.
                </>
            ),
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <g clip-path="url(#clip0_58966_105099)">
                    <path d="M44 22C44 9.84974 34.1503 0 22 0C9.84974 0 0 9.84974 0 22C0 34.1503 9.84974 44 22 44C34.1503 44 44 34.1503 44 22Z" fill="#1A73E8" />
                    <path d="M22 11L13 15V21C13 26.55 16.84 31.74 22 33C27.16 31.74 31 26.55 31 21V15L22 11ZM29 21C29 25.52 26.02 29.69 22 30.93C17.98 29.69 15 25.52 15 21V16.3L22 13.19L29 16.3V21ZM17.41 21.59L16 23L20 27L28 19L26.59 17.58L20 24.17L17.41 21.59Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105099">
                        <rect width="44" height="44" fill="white" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Business-grade security",
            description: (
                <>
                    Keep your business data <span className="text-[#1a73e8] hover:underline cursor-pointer">safe</span> from everyday risks—like phishing, lost devices, and employee turnover—with built-in protection.
                </>
            ),
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <g clip-path="url(#clip0_58966_105108)">
                    <path d="M44 22C44 9.84974 34.1503 0 22 0C9.84974 0 0 9.84974 0 22C0 34.1503 9.84974 44 22 44C34.1503 44 44 34.1503 44 22Z" fill="#1A73E8" />
                    <path d="M32 19V17H30V19H28V21H30V23H32V21H34V19H32Z" fill="white" />
                    <path d="M18 22C20.21 22 22 20.21 22 18C22 15.79 20.21 14 18 14C15.79 14 14 15.79 14 18C14 20.21 15.79 22 18 22ZM18 16C19.1 16 20 16.9 20 18C20 19.1 19.1 20 18 20C16.9 20 16 19.1 16 18C16 16.9 16.9 16 18 16Z" fill="white" />
                    <path d="M18 23C15.33 23 10 24.34 10 27V30H26V27C26 24.34 20.67 23 18 23ZM24 28H12V27.01C12.2 26.29 15.3 25 18 25C20.7 25 23.8 26.29 24 27V28Z" fill="white" />
                    <path d="M22.5098 14.0508C23.4298 15.1108 23.9998 16.4908 23.9998 18.0008C23.9998 19.5108 23.4298 20.8908 22.5098 21.9508C24.4698 21.7008 25.9998 20.0408 25.9998 18.0008C25.9998 15.9608 24.4698 14.3008 22.5098 14.0508Z" fill="white" />
                    <path d="M26.5312 23.8301C27.4212 24.6601 28.0012 25.7001 28.0012 27.0001V30.0001H30.0012V27.0001C30.0012 25.5501 28.4112 24.4901 26.5312 23.8301Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105108">
                        <rect width="44" height="44" fill="white" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Easy IT administration",
            description: (
                <>
                    Set up new team members in minutes. Workspace stays up to date automatically, so you won't have to worry about software updates or security patches.
                </>
            ),
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <g clip-path="url(#clip0_58966_105118)">
                    <path d="M44 22C44 9.84974 34.1503 0 22 0C9.84974 0 0 9.84974 0 22C0 34.1503 9.84974 44 22 44C34.1503 44 44 34.1503 44 22Z" fill="#1A73E8" />
                    <path d="M19.01 24H12V26H19.01V29L23 25L19.01 21V24ZM24.99 23V20H32V18H24.99V15L21 19L24.99 23Z" fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_58966_105118">
                        <rect width="44" height="44" fill="white" />
                    </clipPath>
                </defs>
            </svg>,
            title: "Store and share popular file types",
            description: (
                <>
                    Keep all your work in one secure place with <span className="text-[#1a73e8] hover:underline cursor-pointer">cloud storage</span>. Easily open and edit common file formats like Microsoft® Word, Excel, and more.
                </>
            ),
        },
    ];

    return (
        <section className="w-full container  py-12 px-6 md:px-12 lg:px-12 text-[#1f1f1f]"
            style={{
                borderRadius: "16px",
                background: "linear-gradient(90deg, rgba(33, 123, 254, 0.21) 5.18%, rgba(7, 142, 251, 0.21) 31.68%, rgba(172, 135, 235, 0.21) 54.88%, rgba(238, 77, 93, 0.21) 96.92%)"
            }}
        >
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl! font-normal tracking-tight mb-5">
                    Business benefits
                </h2>
                <p className="text-base md:text-lg text-[#3F3F3F] leading-relaxed">
                    Consolidate your apps into one secure suite. Get helpful, personalized AI-first apps for work.
                </p>
            </div>

            {/* Grid Layout */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
                {benefits.map((benefit, index) => (
                    <div key={index} className="flex flex-col items-start text-left">
                        {/* Icon Badge */}
                        <div className="flex items-center justify-center w-11 h-11 mb-5">
                            {benefit.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl font-medium text-[#1f1f1f] mb-3 leading-snug">
                            {benefit.title}
                        </h3>

                        {/* Description */}
                        <p className="text-[18px] text-[#3c4043] leading-relaxed ">
                            {benefit.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}