import WinterSnow from "@/components/WinterSnow";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer"; // Footer'ı içeri aldık
import FloatingButtons from "@/components/layout/FloatingButtons";
import ContactEventTracker from "@/components/ContactEventTracker";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <ContactEventTracker />
      <WinterSnow />
      <Header />
      <main className="flex-grow pt-24">
        {children}
        <FloatingButtons />
      </main>
      <Footer /> {/* Footer'ı sayfanın en altına yerleştirdik */}
    </div>
  );
}