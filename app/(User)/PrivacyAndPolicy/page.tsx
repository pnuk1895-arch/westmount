import Footer from "@/app/layout/components/Footer";
import Header from "@/app/layout/components/Header";
import PrivacyAndPolicySection from "@/components/pages/PrivacyAndPolicy";


export default function PrivacyAndPolicy() {
    return (
        <>
            <Header />
            <main>
                <PrivacyAndPolicySection/>
            </main>
            <Footer />
        </>
    )
}
