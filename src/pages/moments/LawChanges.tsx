import { useNavigate } from "react-router-dom";
import styles from "./LawChanges.module.css";
import heroImage from "../../assets/images/moments/law-changes.jpg";
import PageWrapper from "../../components/layout/PageWrapper";
import razLight from "../../assets/images/raz/razlight2.png";

export default function LawChanges() {
  const navigate = useNavigate();

  return (
    <PageWrapper imageUrl={razLight}>
      <main className={styles.page}>
        {/* ================= HERO ================= */}
        <header className={styles.hero}>
          <img src={heroImage} alt="" className={styles.heroImage} />
          <div className={styles.heroOverlay} />
          <div className={styles.heroText}>
            <div className={styles.heroTextBlock}>
              <h1>Law Changes That Changed the Game</h1>
              <p>
                When a rule adjustment did more than tidy the margins —
                <br />
                it reshaped how rugby is played.
              </p>
            </div>
          </div>
        </header>

        {/* ================= BACK BUTTON ================= */}
        <div className={styles.backWrap}>
          <button
            className={styles.backButton}
            onClick={() => navigate("/defining-moments")}
          >
            ← Back to Defining Rugby Moments
          </button>
        </div>

        {/* ================= CONTENT ================= */}
        <section className={styles.content}>
          <article className={styles.block}>
            <h2>Law as a Lever</h2>
            <p>
              Rugby evolves not only through players and tactics, but
              through its laws. Small changes in wording, interpretation,
              or enforcement have repeatedly altered the balance between
              attack and defence.
            </p>
            <p>
              At their best, law changes clarify the game. At their most
              influential, they redefine it.
            </p>
          </article>

          {/* ================= 2026 ================= */}
          <section className={styles.yearFeature}>
            <span className={styles.yearBadge}>2026</span>
            <h2>The Year of the Tackle Laws</h2>
            <p className={styles.yearIntro}>
              2026 brought more law change than any year since the
              tackle-height debates began. Trials became full law, two
              tackle techniques were outlawed mid-season, and the first
              big cards under the new laws sparked a fierce debate about
              consistency in the run-up to the 2027 World Cup.
            </p>

            <div className={styles.changeList}>
              <article className={styles.change}>
                <span className={styles.changeDate}>February 2026</span>
                <h3>Shape of the Game review</h3>
                <p>
                  World Rugby&rsquo;s Shape of the Game meeting set the
                  agenda for the year, including an investigation into the
                  &ldquo;hip drop&rdquo; tackle.
                </p>
              </article>

              <article className={styles.change}>
                <span className={styles.changeDate}>1 July 2026</span>
                <h3>Trials become full law</h3>
                <p>
                  On 17 June the World Rugby Council moved four global law
                  trials into full law:
                </p>
                <ul>
                  <li>
                    <strong>20-minute red card</strong>: elite competitions
                    may replace a red-carded player after 20 minutes. It is
                    still one of the most argued-over laws in the game.
                  </li>
                  <li>
                    <strong>Scrum brake foot</strong>, to reduce pressure on
                    heads and necks at engagement.
                  </li>
                  <li>
                    <strong>Water carriers</strong>: restrictions on when
                    they may enter the field.
                  </li>
                  <li>
                    <strong>The TMO</strong> confirmed as a formal part of
                    the officiating team.
                  </li>
                </ul>
              </article>

              <article className={styles.change}>
                <span className={styles.changeDate}>1 July 2026</span>
                <h3>Lower tackle height in community rugby</h3>
                <p>
                  After two years of trials in 10 unions and more than
                  150,000 studied tackles, community rugby adopted a lower
                  legal tackle height: unions choose the waist or the base
                  of the sternum. Elite rugby began its own trial at the
                  World Rugby Junior World Championship in Georgia.
                </p>
              </article>

              <article className={styles.change}>
                <span className={styles.changeDate}>October 2026</span>
                <h3>The knee-drop tackle</h3>
                <p>
                  A law application guideline reminded players that a
                  tackle may not be made from the ground, so dropping to one
                  or both knees before tackling can be penalised. It is not
                  a new law, but it caught many fans by surprise and World
                  Rugby had to explain it again after a backlash online.
                </p>
              </article>

              <article className={`${styles.change} ${styles.changeHot}`}>
                <span className={styles.changeDate}>1 November 2026</span>
                <h3>The hip-drop tackle ban</h3>
                <p>
                  Law 9.13 was amended to name the hip-drop tackle as
                  dangerous play. That is the tackle where a defender uses
                  their bodyweight to pull the ball carrier down and drops
                  onto their legs from behind. The minimum sanction is a
                  penalty, with cards for more dangerous contact.
                </p>
                <p>
                  The ban landed in the middle of the November Tests.
                  Springbok wing Kurt-Lee Arendse was sent off for a hip
                  drop in the Nations Championship final against France.
                  Ireland&rsquo;s Sam Prendergast was cited for a similar
                  tackle, and the citing was dismissed. Pundits including
                  Brian Moore and Bernard Jackman called for clearer
                  guidance, and some wanted the law scrapped.
                </p>
              </article>
            </div>

            <p className={styles.yearOutro}>
              The laws exist to protect players, but 2026 showed how hard
              it is to apply them the same way in every match. With the
              2027 World Cup ahead, how referees apply these laws may
              decide matches.
            </p>
          </section>

          <article className={styles.block}>
            <h2>The Breakdown Revolution</h2>
            <p>
              Few areas of the game have been shaped as profoundly as the
              breakdown. Adjustments around entry, contestability, and
              jackal rights have transformed tempo and continuity.
            </p>
            <p>
              Entire defensive systems emerged — and collapsed — based on
              how referees interpreted these moments.
            </p>
          </article>

          <article className={styles.block}>
            <h2>Protecting the Player, Changing the Contest</h2>
            <p>
              Head contact frameworks and tackle height laws were introduced
              with safety as their priority, yet their ripple effects were
              tactical.
            </p>
            <p>
              Ball carriers adapted. Defenders lowered height. Attacking
              shapes widened. The modern game became faster, but also more
              precise.
            </p>
          </article>

          <article className={styles.block}>
            <h2>Unintended Consequences</h2>
            <p>
              Not every law change landed cleanly. Some shifted incentives
              in unexpected ways, favouring territory over possession or
              reducing contest in open play.
            </p>
            <p>
              These moments remind us that rugby law is not static —
              it is a living framework, constantly refined by experience.
            </p>
          </article>

          <article className={styles.block}>
            <h2>Why Law Changes Matter</h2>
            <p>
              To understand modern rugby, one must understand the laws
              that shaped it. They explain why certain skills dominate,
              why teams attack the way they do, and why eras feel distinct.
            </p>
            <p>
              Law changes are not technical footnotes.
              They are turning points.
            </p>
          </article>
        </section>
      </main>
    </PageWrapper>
  );
}