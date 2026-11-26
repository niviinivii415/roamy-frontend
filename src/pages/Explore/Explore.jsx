import React, { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import ExploreMap from "../../modules/explore/ExploreMap";
import ExploreSearch from "../../modules/explore/ExploreSearch";
import ExploreControls from "../../modules/explore/ExploreControls";
import ExploreDetailPanel from "../../modules/explore/ExploreDetailPanel";
import ExploreDataCreditsModal from "../../modules/explore/ExploreDataCreditsModal";
import ExploreFallbackList from "../../modules/explore/ExploreFallbackList";
import { COUNTRIES, WORLD_FULL_CENTER, WORLD_FULL_ZOOM, WORLD_FULL_PITCH } from "../../data/exploreGeoData";

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState(null); // { type: 'Country'|'Region'|'City'|'Attraction', data: {...} }
  const [hierarchy, setHierarchy] = useState([{ level: "world", label: "World" }]);
  const [webGlAvailable, setWebGlAvailable] = useState(true);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const mapInstanceRef = useRef(null);
  // Stable callback: a new function each render would make ExploreMap rebuild the map on every update
  const handleWebGlFailed = useCallback(() => setWebGlAvailable(false), []);

  // Sync state from URL query parameters (deep linking support)
  useEffect(() => {
    const countryParam = searchParams.get("country") || searchParams.get("destination");
    const regionParam = searchParams.get("region");
    const cityParam = searchParams.get("city");
    const spotParam = searchParams.get("spot");

    if (!countryParam) {
      setSelected(null);
      setHierarchy([{ level: "world", label: "World" }]);
      return;
    }

    const countryObj = COUNTRIES.find(
      (c) => c.name.toLowerCase() === countryParam.toLowerCase() || c.id === countryParam.toLowerCase()
    );

    if (countryObj) {
      if (spotParam) {
        // Deep search down to attraction
        for (const reg of countryObj.regions || []) {
          for (const city of reg.cities || []) {
            const att = city.attractions?.find(
              (a) => a.id === spotParam.toLowerCase() || a.name.toLowerCase() === spotParam.toLowerCase()
            );
            if (att) {
              setSelected({ type: "Attraction", data: att });
              setHierarchy([
                { level: "world", label: "World" },
                { level: "country", label: countryObj.name, data: countryObj },
                { level: "region", label: reg.name, data: reg },
                { level: "city", label: city.name, data: city },
                { level: "attraction", label: att.name, data: att },
              ]);
              return;
            }
          }
        }
      }

      if (cityParam) {
        for (const reg of countryObj.regions || []) {
          const city = reg.cities?.find(
            (ct) => ct.id === cityParam.toLowerCase() || ct.name.toLowerCase() === cityParam.toLowerCase()
          );
          if (city) {
            setSelected({ type: "City", data: city });
            setHierarchy([
              { level: "world", label: "World" },
              { level: "country", label: countryObj.name, data: countryObj },
              { level: "region", label: reg.name, data: reg },
              { level: "city", label: city.name, data: city },
            ]);
            return;
          }
        }
      }

      if (regionParam) {
        const reg = countryObj.regions?.find(
          (r) => r.id === regionParam.toLowerCase() || r.name.toLowerCase() === regionParam.toLowerCase()
        );
        if (reg) {
          setSelected({ type: "Region", data: reg });
          setHierarchy([
            { level: "world", label: "World" },
            { level: "country", label: countryObj.name, data: countryObj },
            { level: "region", label: reg.name, data: reg },
          ]);
          return;
        }
      }

      // Default to Country
      setSelected({ type: "Country", data: countryObj });
      setHierarchy([
        { level: "world", label: "World" },
        { level: "country", label: countryObj.name, data: countryObj },
      ]);
    }
  }, [searchParams]);

  // Navigate back or to a specific level via breadcrumb
  const handleNavigateBreadcrumb = (level, item) => {
    if (level === "world") {
      setSearchParams({});
      setSelected(null);
      setHierarchy([{ level: "world", label: "World" }]);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo({
          center: WORLD_FULL_CENTER,
          zoom: WORLD_FULL_ZOOM,
          pitch: WORLD_FULL_PITCH,
          bearing: 0,
          speed: 0.9,
        });
      }
    } else if (item && item.data) {
      handleSelectNode(level.charAt(0).toUpperCase() + level.slice(1), item.data);
    }
  };

  // Node selection from map click, child chip, or search result
  const handleSelectNode = (type, data) => {
    setSelected({ type, data });

    // Update query params
    const newParams = {};
    if (type === "Country") {
      newParams.country = data.name;
    } else if (type === "Region") {
      // Find parent country
      const parentCountry = COUNTRIES.find((c) => c.regions?.some((r) => r.id === data.id));
      if (parentCountry) newParams.country = parentCountry.name;
      newParams.region = data.name;
    } else if (type === "City") {
      // Find parent country and region
      for (const c of COUNTRIES) {
        for (const r of c.regions || []) {
          if (r.cities?.some((ct) => ct.id === data.id)) {
            newParams.country = c.name;
            newParams.region = r.name;
            newParams.city = data.name;
            break;
          }
        }
      }
    } else if (type === "Attraction") {
      for (const c of COUNTRIES) {
        for (const r of c.regions || []) {
          for (const ct of r.cities || []) {
            if (ct.attractions?.some((a) => a.id === data.id)) {
              newParams.country = c.name;
              newParams.region = r.name;
              newParams.city = ct.name;
              newParams.spot = data.name;
              break;
            }
          }
        }
      }
    }
    setSearchParams(newParams);
  };

  // Search result handler
  const handleSearchResult = (item) => {
    // Find matching object
    const country = COUNTRIES.find((c) => c.id === item.countryId);
    if (!country) return;

    if (item.type === "Country") {
      handleSelectNode("Country", country);
    } else if (item.type === "Region") {
      const reg = country.regions?.find((r) => r.id === item.regionId);
      if (reg) handleSelectNode("Region", reg);
    } else if (item.type === "City") {
      const reg = country.regions?.find((r) => r.id === item.regionId);
      const city = reg?.cities?.find((ct) => ct.id === item.cityId);
      if (city) handleSelectNode("City", city);
    } else if (item.type === "Attraction") {
      const reg = country.regions?.find((r) => r.id === item.regionId);
      const city = reg?.cities?.find((ct) => ct.id === item.cityId);
      const att = city?.attractions?.find((a) => a.id === item.attractionId);
      if (att) handleSelectNode("Attraction", att);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", background: "#0A1A3A" }}>
      {/* Main Map Canvas Area */}
      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {webGlAvailable ? (
          <>
            <ExploreMap
              selected={selected}
              onSelectNode={handleSelectNode}
              onWebGlFailed={handleWebGlFailed}
              mapInstanceRef={mapInstanceRef}
            />

            {/* Floating Top Bar: Search only (breadcrumbs removed) */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 20,
                zIndex: 25,
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                alignItems: "center",
              }}
            >
              <ExploreSearch onSelectResult={handleSearchResult} />
            </div>

            {/* Floating Controls: Bottom Left */}
            <div style={{ position: "absolute", bottom: 24, left: 20, zIndex: 25 }}>
              <ExploreControls
                onResetWorld={() => handleNavigateBreadcrumb("world")}
                onZoomIn={() => mapInstanceRef.current?.zoomIn()}
                onZoomOut={() => mapInstanceRef.current?.zoomOut()}
                onResetTilt={() => mapInstanceRef.current?.resetNorthPitch()}
                onOpenCredits={() => setCreditsOpen(true)}
              />
            </div>

            {/* Detail Drawer Panel (Right Side) */}
            <ExploreDetailPanel
              selected={selected}
              onClose={() => setSelected(null)}
              onSelectChild={handleSelectNode}
              onPlaceSelect={(p) => {
                if (p.city) handleSelectNode("City", p.city);
                else mapInstanceRef.current?.flyTo({ center: p.center, zoom: p.zoom || 9.5, pitch: 55, bearing: 0, speed: 0.9, essential: true });
              }}
            />

            {/* Geographic Data Credits Modal */}
            <ExploreDataCreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
          </>
        ) : (
          <ExploreFallbackList onSelectDestination={(name) => setSearchParams({ destination: name })} />
        )}
      </main>
    </div>
  );
}
