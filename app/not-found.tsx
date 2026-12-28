import Link from "next/link";
import Image from "next/image";
import PikselRunner from "@/components/404/PikselRunner";
import styles from "@/components/404/not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.page} aria-labelledby="not-found-heading">
      <div className={styles.layout}>
        <div className={styles.info}>
          <Link href="/" className={styles.logo} aria-label="Ela Teknoloji ana sayfası"><Image src="/logo/logo.webp" alt="Ela Teknoloji" width={180} height={50} className={styles.logoImage}/></Link>
          <p className={styles.code} aria-label="Hata 404">404<span aria-hidden="true">.</span></p>
          <h1 id="not-found-heading">Aradığınız Sayfa<br className={styles.desktopBreak}/> Bulunamadı</h1>
          <p className={styles.description}>
            Sitemizi çok daha modern ve hızlı bir altyapıya taşıdık. Bu süreçte eski bağlantılardan birine tıklamış veya adresi yanlış yazmış olabilirsiniz. Endişelenmeyin, çözüm üretmek için buradayız.
          </p>
          <div className={styles.actions}>
            <Link href="/" className={styles.home}><span aria-hidden="true" className={styles.homeIcon}>⌂</span> Ana Sayfaya Dön</Link>
            <Link href="/iletisim" className={styles.contact}>İletişime Geç</Link>
          </div>
          <nav className={styles.quick} aria-label="Diğer sayfalar">
            <Link href="/neler-yaptik">Referanslarımız</Link><Link href="/blog">Ela Akademi</Link><Link href="/site-haritasi">Site Haritası</Link>
          </nav>
        </div>
        <PikselRunner />
      </div>
    </section>
  );
}
