import Header from "@/components/layout/header/Header";
import TopHeader from "@/components/TopHeader";

export default function Layout({ children }) {
    return (
        <>
        <TopHeader />
        <Header />
        {children}
        </>
    )
}