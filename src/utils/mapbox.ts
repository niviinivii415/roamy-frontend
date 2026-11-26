// src/utils/mapbox.ts
// Utility helpers for Mapbox / Satellite imagery integration.

export const getMapboxToken = () => {
  return import.meta.env.VITE_MAPBOX_TOKEN;
};

export const createMapboxRasterSource = (map?: any) => {
  // Reliable, high-resolution global satellite imagery matching the photorealistic Earth view
  return {
    type: 'raster',
    tiles: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    ],
    tileSize: 256,
    attribution: 'Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxzoom: 19,
  };
};
