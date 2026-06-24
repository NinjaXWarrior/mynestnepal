import TopHeader from "@/components/TopHeader";

export default function Layout({children}) {

    return (
        <div className="">
            <TopHeader/>
            {children}
        </div>
    )
}