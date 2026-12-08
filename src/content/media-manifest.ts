// Media manifest: the one place to register photos and clips.
//
// To add an asset:
//   1. Export the files into /public/media/<section>/ using the slot's `base` name:
//        image → <base>.webp and <base>.jpg (≤1920px wide)
//        video → <base>.mp4 (H.264) and <base>.webm, plus poster frames
//                <base>-poster.webp and <base>-poster.jpg. Keep each clip under ~3MB.
//   2. Flip the slot's `status` from "pending" to "ready".
// Components never need to change. A "pending" slot renders a labelled placeholder;
// a "ready" slot whose file fails to load falls back to the same placeholder.

export type MediaSection = "fabrication" | "work";

export type MediaAsset = {
  id: string;
  section: MediaSection;
  kind: "image" | "video";
  status: "pending" | "ready";
  /** Path under /public without extension, e.g. "/media/fabrication/batch-trays". */
  base: string;
  /** Alt text for images, or a description of the clip for videos. */
  alt: string;
  caption?: string;
  /** Width / height, used to reserve space and avoid layout shift. */
  aspect: [number, number];
  /** Videos only. Clips ≤ 15s autoplay muted on a loop; longer clips are click-to-play. */
  durationSeconds?: number;
  /** Shown only on the placeholder: what to shoot for this slot. */
  shotNote: string;
};

export const SHORT_CLIP_MAX_SECONDS = 15;

export const mediaManifest: MediaAsset[] = [
  // ── Hardware & Fabrication ────────────────────────────────────────────────
  {
    id: "fab-enclosure-board",
    section: "fabrication",
    kind: "image",
    status: "pending",
    base: "/media/fabrication/enclosure-and-board",
    alt: "A printed enclosure open beside the circuit board it was designed to house",
    caption: "Firmware meets fabrication: the board and the enclosure designed around it.",
    aspect: [16, 10],
    shotNote: "Enclosure and board together, the firmware-meets-fabrication shot",
  },
  {
    id: "fab-p1s-timelapse",
    section: "fabrication",
    kind: "video",
    status: "pending",
    base: "/media/fabrication/p1s-timelapse",
    alt: "Time-lapse of a Bambu Lab P1S printing an enclosure part",
    caption: "Bambu Lab P1S mid-print (time-lapse).",
    aspect: [16, 9],
    durationSeconds: 12,
    shotNote: "Bambu P1S mid-print, time-lapse (≤15s so it loops)",
  },
  {
    id: "fab-batch-trays",
    section: "fabrication",
    kind: "image",
    status: "pending",
    base: "/media/fabrication/batch-trays",
    alt: "Pump-shaped desk holders from a 300-unit production run, laid out in trays",
    caption: "Part of the 300-unit batch, staged in trays.",
    aspect: [4, 3],
    shotNote: "The 300-unit client batch: parts in bulk, in trays",
  },
  {
    id: "fab-wall-panel",
    section: "fabrication",
    kind: "image",
    status: "pending",
    base: "/media/fabrication/tile-wall-panel",
    alt: "Assembled modular wall panel made of repeating printed tiles, roughly 4 by 7 feet",
    caption: "The assembled tile wall panel, roughly 4 × 7 ft.",
    aspect: [4, 3],
    shotNote: "The modular tile wall panel, assembled",
  },
  {
    id: "fab-printsphere",
    section: "fabrication",
    kind: "image",
    status: "pending",
    base: "/media/fabrication/printsphere",
    alt: "PrintSphere: an ESP32-S3 AMOLED display in a printed housing showing live print status",
    caption: "PrintSphere showing live print status from the P1S over LAN MQTT.",
    aspect: [4, 3],
    shotNote: "PrintSphere: ESP32-S3 AMOLED display showing live print status",
  },

  // ── Signature Work tabs ───────────────────────────────────────────────────
  {
    id: "work-dma-uart",
    section: "work",
    kind: "image",
    status: "pending",
    base: "/media/work/uart-trace",
    alt: "Logic analyzer capture of a UART trace decoded on screen",
    caption: "Logic analyzer capture of the UART path.",
    aspect: [16, 9],
    shotNote: "Logic analyzer or scope capture of a UART/SPI trace",
  },
  {
    id: "work-ble-scan",
    section: "work",
    kind: "image",
    status: "pending",
    base: "/media/work/bench",
    alt: "Development board on the bench with a debugger and logic analyzer attached",
    caption: "The bench: target board, debugger, and logic analyzer.",
    aspect: [16, 10],
    shotNote: "Bench shot: board on the desk with debugger and logic analyzer attached",
  },
  {
    id: "work-iot-logger",
    section: "work",
    kind: "video",
    status: "pending",
    base: "/media/work/wake-ble-aws",
    alt: "Device wakes from deep sleep, connects over BLE, and pushes a packet to AWS, with the serial log alongside",
    caption: "Deep sleep → BLE → AWS, with the serial log alongside.",
    aspect: [16, 9],
    durationSeconds: 30,
    shotNote: "20–40s clip: wake from deep sleep, BLE connect, packet to AWS, serial log visible",
  },
  {
    id: "work-test-framework",
    section: "work",
    kind: "image",
    status: "pending",
    base: "/media/work/regression-run",
    alt: "Screen capture of a Jenkins regression run with the PyTest suite passing",
    caption: "A Jenkins regression run with the PyTest suite passing.",
    aspect: [16, 9],
    shotNote: "Screen capture: Jenkins regression run / PyTest suite passing",
  },
  {
    id: "work-memory-map",
    section: "work",
    kind: "image",
    status: "pending",
    base: "/media/work/memory-map-report",
    alt: "Memory map analysis report comparing variables across firmware builds",
    caption: "Memory map analysis report.",
    aspect: [16, 9],
    shotNote: "Screenshot of a memory map analysis report (no asset planned yet)",
  },
];

export function getMedia(id: string): MediaAsset | undefined {
  return mediaManifest.find((asset) => asset.id === id);
}
