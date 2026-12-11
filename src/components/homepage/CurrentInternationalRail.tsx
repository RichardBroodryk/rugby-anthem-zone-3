import { useMemo } from "react";
import styles from "./CurrentInternationalRail.module.css";

import AutoContentRail from "../ui/AutoContentRail";
import WeekendMatchRailCard from "./WeekendMatchRailCard";

import type { MatchData } from "../../data/matches/types";

interface CurrentInternationalRailProps {
  matches: MatchData[];
  loading: boolean;
}

/* Upcoming tournament shown in this rail (men's only). */
const RAIL_TOURNAMENT_INSTANCE = "six-nations-2027";

export default function CurrentInternationalRail({ matches, loading }: CurrentInternationalRailProps) {
  const currentMatches = useMemo(() => {
    return matches
      .filter((match) => {
        if (match.tournamentInstanceId !== RAIL_TOURNAMENT_INSTANCE) {
          return false;
        }

        return match.state === "upcoming";
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [matches]);

  if (loading || currentMatches.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2>Coming up: Six Nations 2027</h2>
          <p>5 February – 13 March 2027 · all 15 fixtures</p>
        </div>
      </div>

      <AutoContentRail autoAdvance className={styles.rail}>
        {currentMatches.map((match) => (
          <WeekendMatchRailCard key={match.id} match={match} />
        ))}
      </AutoContentRail>
    </section>
  );
}