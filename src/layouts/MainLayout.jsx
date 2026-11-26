import { Outlet, useLocation } from "react-router-dom";
import GlobalFooter from "../modules/navigation/GlobalFooter";
import GlassNavbar from "../modules/navigation/FloatingHeroNav";
import TravelAssistant from "../components/common/TravelAssistant";

export default function MainLayout() {
  const location = useLocation();
  const isExplore = location.pathname.startsWith("/explore");

  return (
    <div className="roamy-layout-root" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--cream)" }}>
      {/* Floating glass navbar — rendered on ALL pages including Home */}
      <GlassNavbar />

      {/* Main content viewport */}
      <main id="main-content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Outlet />
      </main>

      {/* Explore is a full-viewport interactive map, so omit footer there; render GlobalFooter on all other pages */}
      {!isExplore && <GlobalFooter />}

      {/* Travel Assistant — rendered via portal to document.body, stays fixed through GSAP pin */}
      <TravelAssistant />
    </div>
  );
}
