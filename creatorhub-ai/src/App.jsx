import React, { useState, useEffect, useCallback } from "react";
import Layout from "./components/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Ideas from "./pages/Ideas.jsx";
import Scripts from "./pages/Scripts.jsx";
import Seo from "./pages/Seo.jsx";
import Hooks from "./pages/Hooks.jsx";
import ContentPack from "./pages/ContentPack.jsx";
import Trends from "./pages/Trends.jsx";
import Daily from "./pages/Daily.jsx";
import { YouTubeSEO, TikTokTool, InstagramTool } from "./pages/Tools.jsx";
import Competitor from "./pages/Competitor.jsx";
import Thumbnail from "./pages/Thumbnail.jsx";
import Schedule from "./pages/Schedule.jsx";
import CalendarPage from "./pages/Calendar.jsx";
import Community from "./pages/Community.jsx";
import Pricing from "./pages/Pricing.jsx";
import Admin from "./pages/Admin.jsx";
import Profile from "./pages/Profile.jsx";

const ROUTES = {
  dashboard: Dashboard,
  ideas: Ideas,
  scripts: Scripts,
  seo: Seo,
  hooks: Hooks,
  pack: ContentPack,
  trends: Trends,
  daily: Daily,
  youtube: YouTubeSEO,
  tiktok: TikTokTool,
  instagram: InstagramTool,
  competitor: Competitor,
  thumbnail: Thumbnail,
  schedule: Schedule,
  calendar: CalendarPage,
  community: Community,
  pricing: Pricing,
  admin: Admin,
  profile: Profile,
};

function readHash() {
  const h = window.location.hash.replace(/^#\/?/, "");
  return ROUTES[h] ? h : "dashboard";
}

export default function App() {
  const [route, setRoute] = useState(readHash);

  useEffect(() => {
    const onHash = () => setRoute(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((id) => {
    if (!ROUTES[id]) id = "dashboard";
    window.location.hash = "/" + id;
    setRoute(id);
  }, []);

  const Page = ROUTES[route] || Dashboard;

  return (
    <Layout route={route} navigate={navigate}>
      <Page navigate={navigate} />
    </Layout>
  );
}
