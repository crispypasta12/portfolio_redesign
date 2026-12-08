// File-naming convention for manifest entries. See src/content/media-manifest.ts.

export function imageSources(base: string) {
  return { webp: `${base}.webp`, jpg: `${base}.jpg` };
}

export function posterSources(base: string) {
  return { webp: `${base}-poster.webp`, jpg: `${base}-poster.jpg` };
}

export function videoSources(base: string) {
  return [
    { src: `${base}.webm`, type: "video/webm" },
    { src: `${base}.mp4`, type: "video/mp4" },
  ];
}

/** Every file a slot expects, relative to /public. Used for the placeholder label and checklist. */
export function expectedFiles(base: string, kind: "image" | "video") {
  const files =
    kind === "image"
      ? Object.values(imageSources(base))
      : [...videoSources(base).map((source) => source.src), ...Object.values(posterSources(base))];
  return files.map((file) => `public${file}`);
}
