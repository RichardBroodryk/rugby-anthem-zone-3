import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useEffect } from "react";
import type { ReactNode } from "react";

import ScrollToTop from "./utils/ScrollToTop";
import { getToken } from "./services/auth";
import RequireTier from "./guards/RequireTier";
import ExternalRedirect, { StadiumRedirect } from "./components/ExternalRedirect";

/* ================= SPLASH / ONBOARDING ================= */
import LandingPage from "./pages/LandingPage";
import PrivacyPage from "./pages/PrivacyPage";
import RefundPage from "./pages/RefundPage";
import AdaptiveLayout from "./layouts/AdaptiveLayout";
import SecondarySplashPage from "./pages/SecondarySplashPage";
import WhatYouGetPage from "./pages/WhatYouGetPage";
import TermsPage from "./pages/TermsPage";
import AccessPendingPage from "./pages/AccessPendingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CheckoutPage from "./pages/CheckoutPage";

/* ================= ACCOUNT ================= */
import AccountSettingsPage from "./pages/AccountSettingsPage";
import ProfilePage from "./pages/ProfilePage";
import ContactPage from "./pages/ContactPage";

/* ================= HOME ================= */
import HomePage from "./pages/HomePage";

/* ================= ANTHEMS ================= */
import NationalAnthemsDirectory from "./pages/NationalAnthemsDirectory";
import NationalAnthemPage from "./pages/NationalAnthemPage";

/* ================= TOURNAMENTS ================= */
import TournamentsHubPage from "./pages/TournamentsHubPage";
import MensTournamentsPage from "./pages/MensTournamentsPage";
import WomensTournamentsPage from "./pages/WomensTournamentsPage";
import TournamentPage from "./pages/TournamentPage";
import SVNSPage from "./pages/SVNSPage";
import SVNSMatchesPage from "./pages/SVNSMatchesPage";
import SVNSPoolsPage from "./pages/SVNSPoolsPage";
import SVNSKnockoutsPage from "./pages/SVNSKnockoutsPage";

/* ================= RANKINGS ================= */
import RankingsMenPage from "./pages/RankingsMenPage";
import RankingsWomenPage from "./pages/RankingsWomenPage";

/* ================= MATCH CENTER ================= */
import MatchCenterPage from "./pages/MatchCenterPage";
import LiveScoresPage from "./pages/LiveScoresPage";
import FixturesPage from "./pages/FixturesPage";
import ResultsPage from "./pages/ResultsPage";
import StatsPage from "./pages/StatsPage";
import MatchPage from "./pages/MatchPage";
import DomesticTablesPage from "./pages/match-center/DomesticTablesPage";
import LeagueTablePage from "./pages/match-center/LeagueTablePage";
import LeagueTableDebugPage from "./pages/match-center/LeagueTableDebugPage";
import ApiLeaguesDebugPage from "./pages/match-center/ApiLeaguesDebugPage";
import LeagueTableTestPage from "./pages/match-center/LeagueTableTestPage";

/* ================= MEDIA ================= */
import MediaHubPage from "./pages/MediaHubPage";
import MatchVideosPage from "./pages/MatchVideosPage";
import PodcastsPage from "./pages/PodcastsPage";
import GreatestHits from "./pages/GreatestHits";
import FanComments from "./pages/FanComments";

/* ================= DEFINING MOMENTS ================= */
import DefiningMomentsPage from "./pages/DefiningMomentsPage";
import WorldCupTurningPoints from "./pages/moments/WorldCupTurningPoints";
import TacticalShifts from "./pages/moments/TacticalShifts";
import LawChanges from "./pages/moments/LawChanges";
import CallsAndDecisions from "./pages/moments/CallsAndDecisions";
import EraDefiningRivalries from "./pages/moments/EraDefiningRivalries";
import CulturalMoments from "./pages/moments/CulturalMoments";

/* ================= INSIDE THE GAME ================= */
import InsideTheGameHubPage from "./pages/InsideTheGameHubPage";
import RefereeHub from "./pages/RefereeHub";
import FantasyLeagueHubPage from "./pages/FantasyLeagueHubPage";
import BreakdownRucksPage from "./pages/inside-the-game/referees/BreakdownRucksPage";
import TMOReviewsPage from "./pages/inside-the-game/referees/TMOReviewsPage";
import LawUpdatesPage from "./pages/inside-the-game/referees/LawUpdatesPage";
import PlayingCharterPage from "./pages/PlayingCharterPage";

/* ================= FANZONE ================= */
import FanzoneHubPage from "./pages/FanzoneHubPage";
import LoyaltyPage from "./pages/LoyaltyPage";
import LiveMatchAudioPage from "./pages/LiveMatchAudioPage";
import PPVPage from "./pages/PPVPage";

/* ================= NEWS ================= */
import NewsHubPage from "./pages/NewsHubPage";
import MyFeedPage from "./pages/MyFeedPage";

/* ================= CALENDAR & MERCH ================= */
import CalendarPage from "./pages/CalendarPage";
import MerchPage from "./pages/MerchPage";

/* ================= MERCH NATIONS ================= */
import SouthAfricaMerchPage from "./pages/merch/SouthAfricaMerchPage";
import NewZealandMerchPage from "./pages/merch/NewZealandMerchPage";
import EnglandMerchPage from "./pages/merch/EnglandMerchPage";
import FranceMerchPage from "./pages/merch/FranceMerchPage";
import WalesMerchPage from "./pages/merch/WalesMerchPage";
import IrelandMerchPage from "./pages/merch/IrelandMerchPage";
import ScotlandMerchPage from "./pages/merch/ScotlandMerchPage";
import ItalyMerchPage from "./pages/merch/ItalyMerchPage";
import AustraliaMerchPage from "./pages/merch/AustraliaMerchPage";
import JapanMerchPage from "./pages/merch/JapanMerchPage";
import FijiMerchPage from "./pages/merch/FijiMerchPage";
import ArgentinaMerchPage from "./pages/merch/ArgentinaMerchPage";

/* ================= ENGAGEMENT ================= */
import MyTeamsPage from "./pages/MyTeamsPage";
import MyTeamsManagePage from "./pages/MyTeamsManagePage";
import NotificationsPage from "./pages/NotificationsPage";

/* ================= HERITAGE ================= */
import HeritageHub from "./pages/heritage/HeritageHub";
import LegendsHub from "./pages/heritage/LegendsHub";
import LegendsMen from "./pages/heritage/LegendsMen";
import LegendsWomen from "./pages/heritage/LegendsWomen";
import SquadsHub from "./pages/heritage/squads/SquadsHub";
import ChampionsHub from "./pages/heritage/ChampionsHub";
import CoachesSupportHub from "./pages/heritage/CoachesSupportHub";
import OfficialsHub from "./pages/heritage/OfficialsHub";
import SquadsMen from "./pages/heritage/squads/SquadsMen";
import SquadsWomen from "./pages/heritage/squads/SquadsWomen";
import ChampionsMen from "./pages/heritage/ChampionsMen";
import ChampionsWomen from "./pages/heritage/ChampionsWomen";
import HeadCoaches from "./pages/heritage/HeadCoaches";
import HeadCoachesWomen from "./pages/heritage/HeadCoaches";
import AssistantCoaches from "./pages/heritage/AssistantCoaches";
import AssistantCoachesWomen from "./pages/heritage/AssistantCoachesWomen";
import SupportStaff from "./pages/heritage/SupportStaff";
import SupportStaffWomen from "./pages/heritage/SupportStaffWomen";
import OfficialsMen from "./pages/heritage/OfficialsMen";
import OfficialsWomen from "./pages/heritage/OfficialsWomen";
import OfficialsMenEras from "./pages/heritage/OfficialsMenEras";
import OfficialsWomenEras from "./pages/heritage/OfficialsWomenEras";
import SquadNation2026 from "./pages/heritage/squads/SquadNation2026";

/* ================= LAYOUTS ================= */
import PublicLayout from "./layouts/PublicLayout";
import AppLayout from "./layouts/AppLayout";

/* ================= DEBUG ================= */
import StatsApiDebugPage from "./pages/StatsApiDebugPage";

/* ================= AUTH GUARD ================= */
function RequireAuth({ children }: { children: ReactNode }) {
  const token = getToken();
  const isDev = process.env.NODE_ENV === "development";

  if (!token && !isDev) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

/* ================= DEV HOME ENTRY ================= */
function DevHomeEntry() {
  const isDev = process.env.NODE_ENV === "development";
  const isLocalhost = window.location.hostname === "localhost";

  if (!isDev || !isLocalhost) {
    return <Navigate to="/" replace />;
  }

  return <Navigate to="/home" replace />;
}

export default function App() {
  const isDev = process.env.NODE_ENV === "development";

  useEffect(() => {
    if (window.location.hostname === "rugbyanthemzone.com") {
      window.location.replace(
        "https://www.rugbyanthemzone.com" +
          window.location.pathname +
          window.location.search
      );
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* ================= DEV ================= */}
        {isDev && <Route path="/dev/home" element={<DevHomeEntry />} />}

        {/* ================= PUBLIC ACCESS FLOW ================= */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/splash-intro" element={<SecondarySplashPage />} />
          <Route path="/welcome" element={<Navigate to="/" replace />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/refunds" element={<RefundPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/what-you-get" element={<WhatYouGetPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/access-pending" element={<AccessPendingPage />} />
        </Route>

        {/* ================= TRAVEL → T-RAZ =================
            Travel content moved to the free T-RAZ site.
            Old RAZ links forward to the matching T-RAZ page. */}
        <Route path="/travel" element={<ExternalRedirect path="/" />} />
        <Route path="/tickets" element={<ExternalRedirect path="/world-cup-2027/tickets/" />} />
        <Route path="/flights" element={<ExternalRedirect path="/world-cup-2027/" />} />
        <Route path="/hotels" element={<ExternalRedirect path="/world-cup-2027/" />} />
        <Route path="/transport" element={<ExternalRedirect path="/world-cup-2027/" />} />
        <Route path="/matchday-journeys" element={<ExternalRedirect path="/world-cup-2027/teams/" />} />
        <Route path="/matchday-planner" element={<ExternalRedirect path="/world-cup-2027/teams/" />} />
        <Route path="/stadiums" element={<ExternalRedirect path="/world-cup-2027/" />} />
        <Route path="/stadium/:slug" element={<StadiumRedirect />} />
        <Route path="/stadium/:slug/matchday" element={<StadiumRedirect />} />

        {/* ================= FREE TASTER: ANTHEMS =================
            Open to everyone. Free anthems play for all; the rest show a
            locked screen unless the account has paid access. */}
        <Route element={<AdaptiveLayout />}>
          <Route path="/anthems" element={<NationalAnthemsDirectory />} />
          <Route path="/anthems/:nationId" element={<NationalAnthemPage />} />
        </Route>

        {/* ================= PAID APP SHELL ================= */}
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          {/* ACCOUNT */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/account/settings" element={<AccountSettingsPage />} />

          {/* ================= PAID CONTENT =================
              Everything below requires a paid (active) account,
              confirmed by the backend — not just a login. */}
          <Route
            element={
              <RequireTier>
                <Outlet />
              </RequireTier>
            }
          >
          {/* HOME */}
          <Route path="/home" element={<HomePage />} />



          {/* TOURNAMENTS */}
          <Route path="/tournaments" element={<TournamentsHubPage />} />
          <Route path="/tournaments/men" element={<MensTournamentsPage />} />
          <Route
            path="/tournaments/women"
            element={<WomensTournamentsPage />}
          />
          <Route path="/tournaments/:slug" element={<TournamentPage />} />
          <Route path="/tournaments/men/:slug" element={<TournamentPage />} />
          <Route
            path="/tournaments/women/:slug"
            element={<TournamentPage />}
          />

          {/* SVNS */}
          <Route path="/svns" element={<SVNSPage />} />
          <Route path="/svns/matches" element={<SVNSMatchesPage />} />
          <Route path="/svns/pools" element={<SVNSPoolsPage />} />
          <Route path="/svns/knockouts" element={<SVNSKnockoutsPage />} />

          {/* RANKINGS */}
          <Route path="/rankings/men" element={<RankingsMenPage />} />
          <Route path="/rankings/women" element={<RankingsWomenPage />} />

          {/* MATCH CENTER */}
          <Route path="/match/:id" element={<MatchPage />} />
          <Route path="/match-center" element={<MatchCenterPage />} />
          <Route path="/live-scores" element={<LiveScoresPage />} />
          <Route path="/fixtures" element={<FixturesPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route
            path="/match-center/domestic"
            element={<DomesticTablesPage />}
          />
          <Route
            path="/match-center/domestic/:leagueId"
            element={<LeagueTablePage />}
          />


          {/* MEDIA */}
          <Route path="/media" element={<MediaHubPage />} />
          <Route path="/videos" element={<MatchVideosPage />} />
          <Route path="/podcasts" element={<PodcastsPage />} />
          <Route path="/greatest-hits" element={<GreatestHits />} />
          <Route path="/comments" element={<FanComments />} />

          {/* DEFINING MOMENTS */}
          <Route path="/defining-moments" element={<DefiningMomentsPage />} />
          <Route
            path="/moments/world-cup-turning-points"
            element={<WorldCupTurningPoints />}
          />
          <Route
            path="/moments/tactical-shifts"
            element={<TacticalShifts />}
          />
          <Route path="/moments/law-changes" element={<LawChanges />} />
          <Route
            path="/moments/calls-decisions"
            element={<CallsAndDecisions />}
          />
          <Route
            path="/moments/era-defining-rivalries"
            element={<EraDefiningRivalries />}
          />
          <Route
            path="/moments/cultural-moments"
            element={<CulturalMoments />}
          />

          {/* INSIDE THE GAME */}
          <Route path="/inside-the-game" element={<InsideTheGameHubPage />} />
          <Route path="/inside-the-game/referees" element={<RefereeHub />} />
          <Route
            path="/inside-the-game/referees/breakdown"
            element={<BreakdownRucksPage />}
          />
          <Route
            path="/inside-the-game/referees/tmo"
            element={<TMOReviewsPage />}
          />
          <Route
            path="/inside-the-game/referees/law-updates"
            element={<LawUpdatesPage />}
          />
          <Route
            path="/inside-the-game/fantasy"
            element={<FantasyLeagueHubPage />}
          />
          <Route
            path="/inside-the-game/playing-charter"
            element={<PlayingCharterPage />}
          />

          {/* FANZONE */}
          <Route path="/fanzone" element={<FanzoneHubPage />} />
          <Route path="/fanzone/loyalty" element={<LoyaltyPage />} />
          <Route path="/fanzone/audio" element={<LiveMatchAudioPage />} />
          <Route path="/fanzone/ppv" element={<PPVPage />} />

          {/* NEWS */}
          <Route path="/news" element={<NewsHubPage />} />
          <Route path="/news/feed" element={<MyFeedPage />} />


          {/* CALENDAR */}
          <Route path="/calendar" element={<CalendarPage />} />

          {/* MERCH */}
          <Route path="/merch" element={<MerchPage />} />
          <Route
            path="/merch/south-africa"
            element={<SouthAfricaMerchPage />}
          />
          <Route
            path="/merch/new-zealand"
            element={<NewZealandMerchPage />}
          />
          <Route path="/merch/england" element={<EnglandMerchPage />} />
          <Route path="/merch/france" element={<FranceMerchPage />} />
          <Route path="/merch/wales" element={<WalesMerchPage />} />
          <Route path="/merch/ireland" element={<IrelandMerchPage />} />
          <Route path="/merch/scotland" element={<ScotlandMerchPage />} />
          <Route path="/merch/italy" element={<ItalyMerchPage />} />
          <Route path="/merch/australia" element={<AustraliaMerchPage />} />
          <Route path="/merch/japan" element={<JapanMerchPage />} />
          <Route path="/merch/fiji" element={<FijiMerchPage />} />
          <Route path="/merch/argentina" element={<ArgentinaMerchPage />} />

          {/* ENGAGEMENT */}
          <Route path="/my-teams" element={<MyTeamsPage />} />
          <Route path="/my-teams/manage" element={<MyTeamsManagePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* HERITAGE */}
          <Route path="/heritage" element={<HeritageHub />} />
          <Route path="/heritage/legends" element={<LegendsHub />} />
          <Route path="/heritage/legends/men" element={<LegendsMen />} />
          <Route path="/heritage/legends/women" element={<LegendsWomen />} />

          <Route path="/heritage/squads" element={<SquadsHub />} />
          <Route path="/heritage/squads/men" element={<SquadsMen />} />
          <Route path="/heritage/squads/women" element={<SquadsWomen />} />
          <Route
            path="/heritage/squads/men/:nation"
            element={<SquadNation2026 />}
          />
          <Route
            path="/heritage/squads/women/:nation"
            element={<SquadNation2026 />}
          />

          <Route path="/heritage/champions" element={<ChampionsHub />} />
          <Route path="/heritage/champions/men" element={<ChampionsMen />} />
          <Route
            path="/heritage/champions/women"
            element={<ChampionsWomen />}
          />

          <Route path="/heritage/coaches" element={<CoachesSupportHub />} />
          <Route
            path="/heritage/coaches/head-coaches"
            element={<HeadCoaches />}
          />
          <Route
            path="/heritage/coaches/assistant-coaches"
            element={<AssistantCoaches />}
          />
          <Route
            path="/heritage/coaches/support-staff"
            element={<SupportStaff />}
          />
          <Route
            path="/heritage/coaches/head-coaches-men"
            element={<HeadCoaches />}
          />
          <Route
            path="/heritage/coaches/head-coaches-women"
            element={<HeadCoachesWomen />}
          />
          <Route
            path="/heritage/coaches/assistant-coaches-men"
            element={<AssistantCoaches />}
          />
          <Route
            path="/heritage/coaches/assistant-coaches-women"
            element={<AssistantCoachesWomen />}
          />
          <Route
            path="/heritage/coaches/support-staff-men"
            element={<SupportStaff />}
          />
          <Route
            path="/heritage/coaches/support-staff-women"
            element={<SupportStaffWomen />}
          />

          <Route path="/heritage/officials" element={<OfficialsHub />} />
          <Route path="/heritage/officials/men" element={<OfficialsMen />} />
          <Route
            path="/heritage/officials/men/eras"
            element={<OfficialsMenEras />}
          />
          <Route
            path="/heritage/officials/women"
            element={<OfficialsWomen />}
          />
          <Route
            path="/heritage/officials/women/eras"
            element={<OfficialsWomenEras />}
          />

          {/* DEBUG — DEV ONLY */}
          {isDev && (
            <>
              <Route path="/debug/api" element={<StatsApiDebugPage />} />
              <Route
                path="/debug/:leagueId"
                element={<LeagueTableDebugPage />}
              />
              <Route
                path="/debug/leagues"
                element={<ApiLeaguesDebugPage />}
              />
              <Route path="/test-table" element={<LeagueTableTestPage />} />
            </>
          )}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}