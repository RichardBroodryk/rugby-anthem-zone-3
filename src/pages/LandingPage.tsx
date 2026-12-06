import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import styles from "./LandingPage.module.css";
import razLogo from "../assets/images/raz/raz-logo-2026.webp";
import PublicFooter from "../components/PublicFooter";
import { anthemNations } from "../data/anthemNations";
import {
  PRODUCT_NAME,
  PRODUCT_TAGLINE,
  PRICE,
  PRICE_NOTE,
  FREE_ANTHEMS,
  TRAZ_URL,
  hasPaidAccess,
} from "../config/product";

const FEATURES = [
  {
    title: "Every anthem, word for word",
    text: "Audio, original lyrics and English translations for the rugby nations — learn them before the stadium does.",
  },
  {
    title: "Match centre",
    text: "Fixtures, results, live scores and stats for the international game.",
  },
  {
    title: "Heritage & defining moments",
    text: "Legends, champions, coaches, officials, rivalries and the moments that shaped rugby.",
  },
  {
    title: "Tournaments & rankings",
    text: "Nations Championship, Six Nations, Bledisloe Cup, Pacific Nations Cup, Tier 2 internationals and world rankings.",
  },
];

const FAQ = [
  {
    q: "Is it a subscription?",
    a: `No. ${PRODUCT_NAME} is a once-off payment of ${PRICE}. There is no subscription and nothing renews.`,
  },
  {
    q: "Can I try it first?",
    a: "Yes — the South Africa, New Zealand and Australia anthems are free to open, no account needed.",
  },
  {
    q: "How do I pay?",
    a: "Create an account, tick the terms, and you go straight to Paddle's secure checkout. Card details never touch our servers.",
  },
  {
    q: "What about travel to matches?",
    a: "Our free sister site T-RAZ covers host cities, stadiums, pre-match pubs and team routes for World Cup 2027.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  // Paid members skip the sales page.
  useEffect(() => {
    if (hasPaidAccess()) navigate("/home", { replace: true });
  }, [navigate]);

  const freeNations = anthemNations.filter((n) => FREE_ANTHEMS.includes(n.id));

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <span className={styles.brand}>Rugby Anthem Zone</span>
        <Link to="/login" className={styles.login}>Log in</Link>
      </header>

      <section className={styles.hero}>
        <img src={razLogo} alt="Rugby Anthem Zone" className={styles.logo} />
        <span className={styles.kicker}>{PRODUCT_TAGLINE}</span>
        <h1>{PRODUCT_NAME}</h1>
        <p className={styles.lead}>
          Sing every anthem, follow every Test and relive rugby&apos;s greatest
          moments — all in one place.
        </p>

        <div className={styles.priceBox}>
          <span className={styles.price}>{PRICE}</span>
          <span className={styles.priceNote}>{PRICE_NOTE}</span>
        </div>

        <div className={styles.ctas}>
          <Link to="/signup" className={styles.primary}>Get {PRODUCT_NAME}</Link>
          <Link to="/anthems" className={styles.secondary}>Try the free anthems</Link>
        </div>
        <p className={styles.secure}>🔒 Secure checkout by Paddle</p>
      </section>

      <section className={styles.section}>
        <h2>Try before you buy</h2>
        <p className={styles.sectionIntro}>These anthems are free — no account needed.</p>
        <div className={styles.freeGrid}>
          {freeNations.map((n) => (
            <Link key={n.id} to={`/anthems/${n.id}`} className={styles.freeCard}>
              <img src={`https://flagcdn.com/w160/${n.code}.png`} alt="" />
              <div>
                <strong>{n.name}</strong>
                <span>{n.anthem.title}</span>
              </div>
              <em>Free</em>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>What you get</h2>
        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.feature}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.ctas} style={{ marginTop: 28 }}>
          <Link to="/signup" className={styles.primary}>Get it for {PRICE}</Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Questions</h2>
        <div className={styles.faq}>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.trazBand}>
        <div>
          <strong>Going to World Cup 2027?</strong>
          <span>Free city guides, stadiums, pubs and routes for all 24 teams.</span>
        </div>
        <a href={TRAZ_URL} className={styles.warm}>Open T-RAZ</a>
      </section>

      <PublicFooter />
    </div>
  );
}
