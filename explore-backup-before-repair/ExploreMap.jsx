import React, { useEffect, useRef, useState, useCallback } from "react";
import * as maplibregl from "maplibre-gl";
import { createMapboxRasterSource } from "../../utils/mapbox";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import "maplibre-gl/dist/maplibre-gl.css";
import { COUNTRIES, WORLD_CENTER, WORLD_ZOOM, WORLD_PITCH, WORLD_BEARING } from "../../data/exploreGeoData";

export default function ExploreMap({
  selected,
  onSelectNode,
  onWebGlFailed,
  mapInstanceRef,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  // Load country boundaries GeoJSON
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    const loadCountries = async () => {
      setGeoLoading(true);
      try {
        const resp = await fetch('/geo/ne_110m_admin_0_countries.geojson');
        if (!resp.ok) throw new Error(`Failed to fetch countries data: ${resp.status}`);
        const data = await resp.json();
        // Add source
        if (!map.getSource('countries')) {
          map.addSource('countries', { type: 'geojson', data });
        }
        // Fill layer
        if (!map.getLayer('countries-fill')) {
          map.addLayer({
            id: 'countries-fill',
            type: 'fill',
            source: 'countries',
            paint: { 'fill-color': '#0A1A3A', 'fill-opacity': 0.4 },
          });
        }
        // Outline layer
        if (!map.getLayer('countries-outline')) {
          map.addLayer({
            id: 'countries-outline',
            type: 'line',
            source: 'countries',
            paint: { 'line-color': '#FFFFFF', 'line-width': 0.8 },
          });
        }
        // Label layer
        if (!map.getLayer('countries-label')) {
          map.addLayer({
            id: 'countries-label',
            type: 'symbol',
            source: 'countries',
            layout: {
              'text-field': ['get', 'name_en'],
              'text-size': ['interpolate', ['linear'], ['zoom'], 2, 10, 6, 20],
              'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
              'text-offset': [0, 0.5],
            },
            paint: {
              'text-color': '#FFFFFF',
              'text-halo-color': '#0A1A3A',
              'text-halo-width': 1.2,
            },
          });
        }
        setGeoError(null);
      } catch (e) {
        console.error(e);
        setGeoError(e.message);
      } finally {
        setGeoLoading(false);
      }
    };
    loadCountries();
  }, [mapLoaded]);

  const retryGeo = useCallback(() => {
    if (mapRef.current) {
      // Remove existing layers/sources if present
      const map = mapRef.current;
      ['countries-fill', 'countries-outline', 'countries-label'].forEach((id) => {
        if (map.getLayer(id)) map.removeLayer(id);
      });
      if (map.getSource('countries')) map.removeSource('countries');
      // Re-trigger load via setting mapLoaded false then true
      setMapLoaded(false);
      setTimeout(() => setMapLoaded(true), 0);
    }
  }, []);



  // Check WebGL support
  const checkWebGL = () => {
    try {
      const canvas = document.createElement("canvas");
      return Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (!checkWebGL()) {
      if (onWebGlFailed) onWebGlFailed();
      return;
    }

    if (!mapContainerRef.current || mapRef.current) return;

    // Built-in resilient, dark ocean aerial style with Mapbox satellite raster imagery and country boundaries
    const aerialStyle = {
      version: 8,
      name: "RoamyVibesAerial",
      sources: {
        // Mapbox satellite raster source
        "mapbox-satellite": createMapboxRasterSource(),
        "carto-labels": {
          type: "raster",
          tiles: [
            "https://basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png",
          ],
          tileSize: 256,
          attribution: "© OpenStreetMap contributors, © CARTO",
          maxzoom: 19,
        },
      },
      layers: [
        {
          id: "background",
          type: "background",
          paint: {
            "background-color": "#0A1A3A",
          },
        },
        {
          id: "satellite-layer",
          type: "raster",
          source: "mapbox-satellite",
          minzoom: 0,
          maxzoom: 22,
          paint: {
            "raster-opacity": 0.95,
            "raster-contrast": 0.08,
            "raster-saturation": 0.05,
          },
        },
        {
          id: "labels-layer",
          type: "raster",
          source: "carto-labels",
          minzoom: 1,
          maxzoom: 19,
          paint: {
            "raster-opacity": 0.88,
          },
        },
      ],
    };
      version: 8,
      name: "RoamyVibesAerial",
      sources: {
        // Mapbox satellite raster source
        "mapbox-satellite": createMapboxRasterSource(),
        "carto-labels": {
          type: "raster",
          tiles: [
            "https://basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png",
          ],
          tileSize: 256,
          attribution: "© OpenStreetMap contributors, © CARTO",
          maxzoom: 19,
        },
      },
      layers: [
        {
          id: "background",
          type: "background",
          paint: {
            "background-color": "#0A1A3A",
          },
        },
        {
          id: "satellite-layer",
          type: "raster",
          source: "mapbox-satellite",
          minzoom: 0,
          maxzoom: 22,
          paint: {
            "raster-opacity": 0.95,
            "raster-contrast": 0.08,
            "raster-saturation": 0.05,
          },
        },
        {
          id: "labels-layer",
          type: "raster",
          source: "carto-labels",
          minzoom: 1,
          maxzoom: 19,
          paint: {
            "raster-opacity": 0.88,
          },
        },
      ],
    };
      version: 8,
      name: "RoamyVibesAerial",
      sources: {
        "osm-satellite-imagery": {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          attribution: "Esri, Maxar, Earthstar Geographics, and the GIS User Community",
          maxzoom: 18,
        },
        "carto-labels": {
          type: "raster",
          tiles: [
            "https://basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png",
          ],
          tileSize: 256,
          attribution: "© OpenStreetMap contributors, © CARTO",
          maxzoom: 19,
        },
      },
      layers: [
        {
          id: "background",
          type: "background",
          paint: {
            "background-color": "#0A1A3A",
          },
        },
        {
          id: "satellite-layer",
          type: "raster",
          source: "osm-satellite-imagery",
          minzoom: 0,
          maxzoom: 19,
          paint: {
            "raster-opacity": 0.95,
            "raster-contrast": 0.08,
            "raster-saturation": 0.05,
          },
        },
        {
          id: "labels-layer",
          type: "raster",
          source: "carto-labels",
          minzoom: 1,
          maxzoom: 19,
          paint: {
            "raster-opacity": 0.88,
          },
        },
      ],
    };

    try {
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: aerialStyle,
        center: WORLD_CENTER,
        zoom: WORLD_ZOOM,
        pitch: WORLD_PITCH,
        bearing: WORLD_BEARING,
        maxPitch: 75,
        attributionControl: false,
      });

      map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

      map.on("load", () => {
        mapRef.current = map;
        if (mapInstanceRef) mapInstanceRef.current = map;
        setMapLoaded(true);
      });

      map.on("error", (e) => {
        // Fallback to basic Carto style if imagery server is unavailable
        console.warn("MapLibre tile notice:", e);
      });

      return () => {
        markersRef.current.forEach((m) => m.remove());
        map.remove();
        mapRef.current = null;
      };
    } catch (err) {
      console.error("Failed to initialize MapLibre GL:", err);
      if (onWebGlFailed) onWebGlFailed();
    }
  }, [onWebGlFailed, mapInstanceRef]);

  // Sync Markers with Map state
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // If World level: show Country Pins
    if (!selected || selected.type === "World") {
      COUNTRIES.forEach((c) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker country-marker";
        el.innerHTML = `
          <div style="
            background: rgba(10, 26, 58, 0.92);
            color: #FAF6EE;
            border: 1px solid #D9B76E;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 4px 18px rgba(0,0,0,0.4);
            transition: transform 0.2s, background 0.2s;
            font-family: var(--font-display);
          ">
            <span>${c.flag}</span>
            <span>${c.name}</span>
          </div>
        `;
        el.onclick = () => onSelectNode("Country", c);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(c.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If Country level: show Region pins
    if (selected && selected.type === "Country" && selected.data?.regions) {
      selected.data.regions.forEach((r) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker region-marker";
        el.innerHTML = `
          <div style="
            background: rgba(31, 79, 216, 0.9);
            color: #FFFFFF;
            border: 1px solid #4FA8D8;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 4px 18px rgba(0,0,0,0.35);
          ">
            <span>🧭</span>
            <span>${r.name}</span>
          </div>
        `;
        el.onclick = () => onSelectNode("Region", r);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(r.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If Region level: show City pins
    if (selected && selected.type === "Region" && selected.data?.cities) {
      selected.data.cities.forEach((city) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker city-marker";
        el.innerHTML = `
          <div style="
            background: rgba(217, 183, 110, 0.95);
            color: #0A1A3A;
            border: 1px solid #FFFFFF;
            padding: 5px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            box-shadow: 0 4px 14px rgba(0,0,0,0.3);
          ">
            <span>📍</span>
            <span>${city.name}</span>
          </div>
        `;
        el.onclick = () => onSelectNode("City", city);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(city.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If City level: show Attraction pins
    if (selected && selected.type === "City" && selected.data?.attractions) {
      selected.data.attractions.forEach((att) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker attraction-marker";
        el.innerHTML = `
          <div style="
            background: #FFFFFF;
            color: #1F4FD8;
            border: 2px solid #1F4FD8;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(0,0,0,0.35);
          ">
            ★ ${att.name}
          </div>
        `;
        el.onclick = () => onSelectNode("Attraction", att);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(att.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }
  }, [selected, mapLoaded, onSelectNode]);

  // Fly to target when selected changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || !selected) return;

    const { center, zoom, pitch, bearing } = selected.data || {};
    if (center) {
      map.flyTo({
        center,
        zoom: zoom || 6,
        pitch: pitch || 60,
        bearing: bearing || 0,
        speed: 0.9,
        curve: 1.4,
        essential: true,
      });
    }
  }, [selected, mapLoaded]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      {/* MapLibre DOM Node */}
              {/* Loading overlay for GeoJSON */}
        <LoadingOverlay loading={geoLoading} error={geoError} onRetry={retryGeo} />

      {/* Cloud border overlay at viewport edges for aerial depth (Section 5) */}
      <div
        className="cloud-edge-vignette"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          boxShadow: "inset 0 0 110px 40px rgba(250, 246, 238, 0.45)",
          zIndex: 10,
        }}
      />
    </div>
  );
}
