import AwsOptimization from "@/app/(aws)/aws/components/AwsOptimization";

export default function Features() {
    const checkItems = [
        "Access world-class apps like Photoshop, Illustrator, and Premiere Pro.",
        "Simplify subscription management for teams and businesses.",
        "Stay ahead with regular updates and the latest features from Adobe.",
        "Get expert support to unlock your full creative potential.",
    ];
    const checkItems2 = [
        "Collaborate in real-time with shared libraries and project folders.",
        "Boost productivity using templates, presets, and automation features.",
        "Access your projects seamlessly across devices, anytime, anywhere.",
        "Rely on expert support tailored to your creative needs.",
    ];

    return (
        <section className="flex flex-col gap-[5rem] xl:gap-[7rem] my-[3rem] md:my-[6rem] ">
            <AwsOptimization
                btnclassName={"bg-[#0062CA] text-white"}
                imgSrc={"/images/optimized/aws/capabilities.png"}
                list={checkItems}
                title={"Unleash Your Creativity with the Power of Adobe"}
                content={
                    "At Nest Nepal, accessing major creative tools whether individually or as a team has never been easier, thanks to Adobe's powerful suite of creative software. Adobe Creative Cloud empowers you to create everything from attention-grabbing visuals to professional-grade video edits."
                }
                btn_link={"#plans"}
            />
            <AwsOptimization
                btnclassName={"bg-[#0062CA] text-white"}
                imgSrc={"/images/optimized/aws/seamless.png"}
                reverse={true}
                list={checkItems2}
                title={"Enhance Productivity with Adobe’s Cutting-Edge Solutions"}
                content={
                    "Productivity and collaboration are key to success in the creative industry. That’s why Nest Nepal has partnered with Adobe to enhance workflows and drive innovation in design. Whether you’re working solo or with a team, Adobe’s advanced features and our support help you achieve your creative goals effortlessly."
                }
                btn_link={"#plans"}
            />
        </section>
    )
}