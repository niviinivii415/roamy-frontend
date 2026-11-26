/**
 * Cloud fly-through image-sequence configuration.
 *
 * HOW TO USE REAL FOOTAGE
 * ───────────────────────
 *  1. Run the ffmpeg commands below to extract WebP frames from your video:
 *
 *     Desktop (1920 px wide, ~180 frames):
 *       ffmpeg -i clouds.mp4 -vf "fps=24,scale=1920:-2" -c:v libwebp -q:v 75 public/sequence/desktop/frame_%04d.webp
 *
 *     Mobile (960 px wide, ~100 frames):
 *       ffmpeg -i clouds.mp4 -vf "fps=12,scale=960:-2"  -c:v libwebp -q:v 70 public/sequence/mobile/frame_%04d.webp
 *
 *  2. Place a single representative poster frame at:
 *       public/sequence/poster.webp
 *
 *  3. Place a transparent skydiver cutout at:
 *       public/skydiver.png
 *
 *  4. Adjust `frameCount` below to match the number of frames you extracted.
 *
 * While frames are missing, the hero shows a branded sky-gradient placeholder
 * with full scroll mechanics, so you can test everything immediately.
 */

export const SEQUENCE_CONFIG = {
  desktop: {
    basePath: "/sequence/desktop",
    frameCount: 180,     // Target: 150–240 frames, 1920 px wide
    extension: "webp",
  },
  mobile: {
    basePath: "/sequence/mobile",
    frameCount: 100,     // Target: 90–120 frames, 960 px wide
    extension: "webp",
  },
  posterPath: "/sequence/poster.webp",
  skydiverPath: "/skydiver.png",
};
