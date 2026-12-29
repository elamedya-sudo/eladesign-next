import { Metadata } from "next";

const paymentUrl = "https://www.paytr.com/link/YBXRBQk";

export const metadata: Metadata = {
  title: "Online Ödeme | Ela Teknoloji ve Tasarım",
  description: "Ela Teknoloji ve Tasarım projeleriniz için PayTR altyapısı ve 3D Secure güvencesiyle kredi kartınızla hızlıca ödeme yapabilirsiniz.",
};

export default function OnlineOdemePage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      
      {/* ÜST BÖLÜM (HERO) */}
      <div className="bg-slate-900 pt-32 pb-20 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-[#933c81]/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 text-center relative z-10">
          <p className="text-[14px] font-semibold uppercase tracking-widest text-[#e890d6] mb-4">
            GÜVENLİ ÖDEME NOKTASI
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Hızlı ve Güvenli <br className="hidden md:block" />
            <span style={{ color: "#e890d6" }}>Online Ödeme</span>
          </h1>
          <p className="text-slate-300 text-[17px] font-light max-w-2xl mx-auto">
            Projeleriniz için ödemelerinizi PayTR altyapısı ile 3D Secure güvencesi altında kredi kartınızla gerçekleştirebilirsiniz.
          </p>
        </div>
      </div>

      {/* İÇERİK VE İFRAME ALANI */}
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 p-2 md:p-6 lg:p-8 border border-slate-100 flex flex-col items-center">
          
          <div className="w-full relative">
            <div className="mb-4 flex justify-center">
              <a
                href={paymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#933c81] underline underline-offset-4 hover:text-slate-900"
              >
                Ödeme formunu yeni sekmede aç
                <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3h7v7M21 3 10 14M10 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5" />
                </svg>
              </a>
            </div>
            {/* Taksit seçenekleri formu uzatabilir. Tarayıcının iframe kaydırmasını açık bırak. */}
            <iframe
              src={paymentUrl}
              className="block w-full h-[1200px] md:h-[1050px] border-0 rounded-2xl bg-white"
              allowFullScreen
              title="PayTR Güvenli Ödeme Sistemi"
            />
          </div>

          {/* Güvenlik Rozetleri */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-slate-500 text-[14px] font-medium">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              <span>256-Bit SSL Sertifikası</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span>3D Secure Güvencesi</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">PayTR</span> Altyapısı
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}