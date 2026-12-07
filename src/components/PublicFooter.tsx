import { Link } from "react-router-dom";
import { TRAZ_URL } from "../config/product";
import styles from "./PublicFooter.module.css";

export default function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.family}>
        <span className={styles.familyTitle}>More from Rugby Anthem Zone</span>
        <div className={styles.familyLinks}>
          <a href="https://www.raz7evens.co.za">
            <strong>RAZ 7evens</strong>
            <span>Men&apos;s and women&apos;s Sevens</span>
          </a>
          <a href={`${TRAZ_URL}/world-cup-2027/`}>
            <strong>T-RAZ World Cup 2027</strong>
            <span>Free travel guide: cities, stadiums, team routes</span>
          </a>
          <a href={`${TRAZ_URL}/sevens/`}>
            <strong>T-RAZ Sevens</strong>
            <span>Free guides to every Sevens city</span>
          </a>
        </div>
      </div>
      <nav className={styles.links} aria-label="Legal and help">
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/refunds">Refunds</Link>
        <Link to="/contact">Contact</Link>
        <a href={TRAZ_URL}>T-RAZ travel guide</a>
      </nav>
      <p className={styles.small}>
        © {new Date().getFullYear()} Rugby Anthem Zone. Payments are processed
        securely by Paddle. Rugby Anthem Zone is independent and not affiliated
        with World Rugby or any union.
      </p>
    </footer>
  );
}
