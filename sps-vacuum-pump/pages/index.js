import SeoHead from "../components/SeoHead";
import { webPageSchema } from "../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../lib/LanguageContext";
import homeStyles from "../styles/Home.module.css";

export default function Accueil() {
  const { t } = useLanguage();
  const e = t.equipement;
  const h = t.home;
  const m = t.meta;

  return (
    <>
      <SeoHead
        title={m.home_title}
        description={m.home_description}
        path="/"
        image="https://spsvacuumpump.com/images/accueil-hero.png"
        keywords={m.keywords}
        jsonLd={webPageSchema({
          title: m.home_title,
          description: m.home_description,
          path: "/",
        })}
      />

      <div className={homeStyles.homeMobileWrap}>
        <section className={homeStyles.heroLanding}>
          <div className={homeStyles.heroImgWrap}>
            <Image
              src="/images/accueil-hero.png"
              alt={m.hero_alt}
              fill
              className={homeStyles.heroImg}
              priority
            />
          </div>
          <Link href="/produits" className={homeStyles.heroScrollBtn}>
            {e.view_products}
          </Link>
        </section>

        <section className={homeStyles.d25Section} aria-labelledby="screw-home-title">
          <div className={homeStyles.d25Inner}>
            <div className={homeStyles.d25Copy}>
              <p className={homeStyles.d25Title} id="screw-home-title">
                {h.screw_title}
              </p>
              <p className={homeStyles.d25Text}>{h.screw_text}</p>
              <Link href="/produits#pompe-vis" className={homeStyles.infoCta}>
                {h.screw_cta}
              </Link>
            </div>
            <div className={homeStyles.d25ImgWrap}>
              <Image
                src="/images/equipement/pompe-vis-fiche.png"
                alt={h.screw_title}
                width={1200}
                height={900}
                className={homeStyles.d25Img}
              />
            </div>
          </div>
        </section>

        <section className={homeStyles.d25Section} aria-labelledby="vacuum-home-title">
          <div className={homeStyles.d25Inner}>
            <div className={homeStyles.d25Copy}>
              <p className={homeStyles.d25Title} id="vacuum-home-title">
                {h.vacuum_title}
              </p>
              <p className={homeStyles.d25Text}>{h.vacuum_text}</p>
              <Link href="/produits#pompe-vacuum" className={homeStyles.infoCta}>
                {h.vacuum_cta}
              </Link>
            </div>
            <div className={homeStyles.d25ImgWrap}>
              <Image
                src="/images/equipement/pompe-vacuum-fiche.png"
                alt={h.vacuum_title}
                width={1200}
                height={900}
                className={homeStyles.d25Img}
              />
            </div>
          </div>
        </section>

        <section className={homeStyles.d25Section} aria-labelledby="trap-home-title">
          <div className={homeStyles.d25Inner}>
            <div className={homeStyles.d25Copy}>
              <p className={homeStyles.d25Title} id="trap-home-title">
                {h.trap_title}
              </p>
              <p className={homeStyles.d25Text}>{h.trap_text}</p>
              <p className={homeStyles.noticeAlert}>{h.trap_notice}</p>
              <Link href="/produits#trappe-humidite" className={homeStyles.infoCta}>
                {h.trap_cta}
              </Link>
            </div>
            <div className={homeStyles.d25ImgWrap}>
              <Image
                src="/images/equipement/trappe-humidite-fiche.png"
                alt={h.trap_title}
                width={1200}
                height={900}
                className={homeStyles.d25Img}
              />
            </div>
          </div>
        </section>

        <section className={homeStyles.d25Section} aria-labelledby="canneuse-home-title">
          <div className={homeStyles.d25Inner}>
            <div className={homeStyles.d25Copy}>
              <p className={homeStyles.d25Title} id="canneuse-home-title">
                {h.canneuse_title}
              </p>
              <p className={homeStyles.saleHome}>{h.canneuse_sale}</p>
              <p className={homeStyles.d25Text}>
                <span className={homeStyles.priceWasHome}>{h.canneuse_was}</span>
                <span className={homeStyles.priceNowrap}>{h.canneuse_price}</span>
              </p>
              <Link href="/produits#canneuse-automatique" className={homeStyles.infoCta}>
                {h.canneuse_cta}
              </Link>
            </div>
            <div className={homeStyles.d25ImgWrap}>
              <Image
                src="/images/equipement/canneuse-automatique-fiche.png"
                alt={h.canneuse_title}
                width={1200}
                height={900}
                className={homeStyles.d25Img}
              />
            </div>
          </div>
        </section>

        <section className={homeStyles.d25Section} aria-labelledby="d25-home-title">
          <div className={homeStyles.d25Inner}>
            <div className={homeStyles.d25Copy}>
              <p className={homeStyles.d25Title} id="d25-home-title">
                {h.d25_title}
              </p>
              <p className={homeStyles.d25Text}>{h.d25_text}</p>
              <Link href="/produits#pompe-diaphragme" className={homeStyles.infoCta}>
                {h.d25_cta}
              </Link>
            </div>
            <div className={homeStyles.d25ImgWrap}>
              <Image
                src="/images/equipement/pompe-diaphragme-fiche.png"
                alt={h.d25_title}
                width={1200}
                height={900}
                className={homeStyles.d25Img}
              />
            </div>
          </div>
        </section>

        <div className={homeStyles.mobilePanel}>
          <p className={homeStyles.mobileTagline}>{h.mobile_tagline}</p>
          <a href="tel:8197435003" className={homeStyles.mobileCall}>
            📞 (819) 743-5003 — {h.mobile_call}
          </a>
          <nav className={homeStyles.mobileLinks}>
            <Link href="/produits">{h.mobile_links_products}</Link>
            <Link href="/pieces">{h.mobile_links_parts}</Link>
            <Link href="/garantie">{h.mobile_links_warranty}</Link>
            <Link href="/contact">{h.mobile_links_contact}</Link>
          </nav>
        </div>
      </div>
    </>
  );
}
