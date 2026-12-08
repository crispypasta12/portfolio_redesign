// Content for the "// fabrication" section. Media ids refer to src/content/media-manifest.ts.

export type FabricationProject = {
  id: string;
  title: string;
  /** Leave empty to keep the client unnamed on the site. */
  client: string;
  summary: string;
  tags: string[];
  mediaId: string;
};

export const fabricationIntro = {
  paragraph:
    "I run a small 3D printing operation on a Bambu Lab P1S: enclosures, fixtures, and jigs for the devices I build, plus commercial client work. It means a board I bring up on Monday can be in a fitted enclosure by Friday, and a design that works can be produced in batches without waiting on a vendor.",
  mediaIds: ["fab-p1s-timelapse", "fab-enclosure-board"],
};

export const fabricationClientWork: FabricationProject[] = [
  {
    id: "desk-holder",
    title: "Pump-shaped desk holder, 300-unit production run",
    client: "",
    summary:
      "A business-card tray and pen holder in the shape of a pump. Design, tolerance iteration, and batch production of 300 units.",
    tags: ["Product design", "Tolerance iteration", "Batch production"],
    mediaId: "fab-batch-trays",
  },
  {
    id: "tile-wall",
    title: "Modular tile wall panel, roughly 4 × 7 ft",
    client: "",
    summary:
      "A wall panel built from repeating printed tiles. Parametric tile design, print-time and material optimization across a large part count, and assembly tolerances.",
    tags: ["Parametric design", "Print-time optimization", "Assembly tolerances"],
    mediaId: "fab-wall-panel",
  },
];

export const printSphere = {
  title: "PrintSphere",
  summary:
    "A Waveshare ESP32-S3 AMOLED display running custom firmware that talks to the P1S over LAN MQTT for live print status. Custom firmware on off-the-shelf hardware, in an enclosure I designed and printed: both halves of a device in one object.",
  tags: ["ESP32-S3", "Custom firmware", "LAN MQTT", "AMOLED", "Printed enclosure"],
  mediaId: "fab-printsphere",
};
