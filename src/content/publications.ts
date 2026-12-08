// Publications, synced to Google Scholar. Citation counts drive the stats, the chart,
// and the hero total, so update them here only.

export type ResearchArea =
  | "Grid cybersecurity"
  | "Firmware security"
  | "Wireless & antennas"
  | "Additive manufacturing";

export type Publication = {
  id: string;
  title: string;
  /** Short label for the citation chart. */
  shortTitle: string;
  authors: string;
  venue: string;
  /** Short venue tag, e.g. "eGRID". */
  venueShort: string;
  kind: "Conference paper" | "M.S. thesis" | "Book chapter";
  location: string;
  /** Four-digit year, or a status such as "In prep" for unpublished work. */
  year: string;
  citations: number | null;
  doi: string | null;
  downloadUrl?: string;
  downloadLabel?: string;
  funding: string | null;
  area: ResearchArea;
  /** One headline result, taken from the paper's abstract. */
  highlight?: string;
  abstract: string;
  keywords: string[];
};

export const publications: Publication[] = [
  {
    id: "egrid-2021-ransomware-detection",
    title:
      "Ransomware Attack Modeling and Artificial Intelligence-Based Ransomware Detection for Digital Substations",
    shortTitle: "AI ransomware detection for substations",
    authors: "S. R. B. Alvee, B. Ahn, T. Kim, Y. Su, Y. W. Youn, M. H. Ryu",
    venue: "6th IEEE Workshop on the Electronic Grid (eGRID)",
    venueShort: "eGRID",
    kind: "Conference paper",
    location: "New Orleans, LA, USA",
    year: "2021",
    citations: 47,
    doi: "https://doi.org/10.1109/eGRID52793.2021.9662158",
    funding: "DOE (DE-EE0009026) | NSF (EEC-1359414) | KERI",
    area: "Grid cybersecurity",
    highlight: "96.22% detection accuracy",
    abstract:
      "This paper models ransomware attacks targeting digital substations and evaluates a CNN-based detection approach using 2-D grayscale image files converted from binaries, reaching 96.22% detection accuracy.",
    keywords: ["AI", "CNN", "cybersecurity", "smart grid", "ransomware"],
  },
  {
    id: "dmc-2022-firmware-malware",
    title: "Device-Centric Firmware Malware Detection for Smart Inverters using Deep Transfer Learning",
    shortTitle: "Firmware malware detection for smart inverters",
    authors: "S. R. B. Alvee, B. H. Ahn, S. Ahmad, K. T. Kim, T. Kim, J. Zeng",
    venue: "IEEE Design Methodologies Conference (DMC)",
    venueShort: "DMC",
    kind: "Conference paper",
    location: "Bath, United Kingdom",
    year: "2022",
    citations: 18,
    doi: "https://doi.org/10.1109/DMC55175.2022.9906538",
    funding: null,
    area: "Firmware security",
    highlight: "98% firmware malware detection accuracy",
    abstract:
      "This work explores malware attacks on smart inverters and proposes a deep transfer-learning framework that improves development speed while reaching 98% firmware malware detection accuracy.",
    keywords: ["deep transfer learning", "firmware security", "malware", "smart inverter"],
  },
  {
    id: "isgt-2022-apt-testbed",
    title:
      "Advanced Persistent Threat (APT)-Style Attack Modeling and Testbed for Power Transformer Diagnosis System in a Substation",
    shortTitle: "APT attack modeling and substation testbed",
    authors: "S. Ahmad, B. H. Ahn, S. R. B. Alvee, D. Trevino, T. Kim, Y. W. Youn, M. H. Ryu",
    venue: "IEEE Power & Energy Society Innovative Smart Grid Technologies (ISGT)",
    venueShort: "ISGT",
    kind: "Conference paper",
    location: "New Orleans, LA, USA",
    year: "2022",
    citations: 15,
    doi: "https://doi.org/10.1109/ISGT50606.2022.9817518",
    funding: "Korea Electrotechnology Research Institute (KERI)",
    area: "Grid cybersecurity",
    highlight: "Real-time simulator security testbed",
    abstract:
      "Provides practical APT attack models and a security testbed for power transformer diagnosis systems in digital substations, including a real-time simulator and penetration testing environment.",
    keywords: ["APT", "digital substation", "cybersecurity", "attack modeling", "testbed"],
  },
  {
    id: "egrid-2021-pv-threat-modeling",
    title: "Ransomware Security Threat Modeling for Photovoltaic Systems",
    shortTitle: "Ransomware threat modeling for PV systems",
    authors: "Y. Su, B. Ahn, S. R. B. Alvee, T. Kim, J. Choi, S. C. Smith",
    venue: "6th IEEE Workshop on the Electronic Grid (eGRID)",
    venueShort: "eGRID",
    kind: "Conference paper",
    location: "New Orleans, LA, USA",
    year: "2021",
    citations: 14,
    doi: "https://doi.org/10.1109/eGRID52793.2021.9662163",
    funding: "NSF (EEC-1359414)",
    area: "Grid cybersecurity",
    highlight: "Validated on a real-time HIL PV testbed",
    abstract:
      "Introduces a ransomware threat-modeling method for photovoltaic systems and validates it through a real-time HIL PV security testbed.",
    keywords: ["PV systems", "ransomware", "HIL", "threat modeling", "penetration testing"],
  },
  {
    id: "iemtronics-2020-humidity-antenna",
    title: "On-Body Humidity Sensing Antenna with Polyimide for BAN Applications over 5G Networks",
    shortTitle: "On-body humidity sensing antenna (5G)",
    authors: "M. M. Rahman, M. A. Nayeem, S. Nahid, S. R. B. Alvee, R. R. Hasan, M. A. Rahman",
    venue: "IEEE International IoT, Electronics and Mechatronics Conference (IEMTRONICS)",
    venueShort: "IEMTRONICS",
    kind: "Conference paper",
    location: "Vancouver, BC, Canada",
    year: "2020",
    citations: 7,
    doi: "https://doi.org/10.1109/IEMTRONICS51293.2020.9216331",
    funding: null,
    area: "Wireless & antennas",
    highlight: "38 GHz mm-wave antenna",
    abstract:
      "Proposes an on-body humidity sensing antenna with polyimide operating at 38 GHz for BAN and 5G applications, comparing two antenna constructions and their humidity sensitivity.",
    keywords: ["5G", "antenna", "humidity sensing", "wearable", "mm-wave", "BAN"],
  },
  {
    id: "thesis-2022",
    title: "Study on Artificial Intelligence-Based Ransomware Detection for Digital Substations",
    shortTitle: "M.S. thesis",
    authors: "S. R. B. Alvee",
    venue: "Texas A&M University-Kingsville",
    venueShort: "Thesis",
    kind: "M.S. thesis",
    location: "Kingsville, TX",
    year: "2022",
    citations: null,
    doi: null,
    downloadUrl: "/uploads/Master%27s%20Thesis.pdf",
    downloadLabel: "Download thesis (PDF)",
    funding: "DOE (DE-EE0009026) | NSF (EEC-1359414) | KERI",
    area: "Grid cybersecurity",
    abstract:
      "Master's thesis expanding on the ransomware detection research for digital substations, covering attack modeling and CNN-based detection methods with broader experimental analysis.",
    keywords: ["ransomware", "AI", "CNN", "smart grid", "substation", "thesis"],
  },
  {
    id: "chapter-3d-printing-fluid-devices",
    title: "Basics of 3D Printing for Fluid Devices",
    shortTitle: "Book chapter: 3D printing for fluid devices",
    authors: "S. R. B. Alvee",
    venue: "Chapter 2 in Water Purification by 3D-Printing Devices (Wiley–Scrivener)",
    venueShort: "Wiley",
    kind: "Book chapter",
    location: "",
    year: "In prep",
    citations: null,
    doi: null,
    funding: null,
    area: "Additive manufacturing",
    abstract:
      "Book chapter in preparation for Water Purification by 3D-Printing Devices, published by Wiley–Scrivener.",
    keywords: ["3D printing", "fluid devices", "water purification"],
  },
];

const selfAuthorPattern = /^(?:S\.?\s*R\.?\s*B\.?\s*Alvee|S\.?\s*R\.?\s*Bin\s+Alvee)$/;

export function authorList(authors: string) {
  return authors.split(/,\s*/);
}

export function isSelfAuthor(name: string) {
  return selfAuthorPattern.test(name.trim());
}

export function isLeadAuthor(publication: Publication) {
  return isSelfAuthor(authorList(publication.authors)[0] ?? "");
}

const cited = publications.filter((publication) => publication.citations !== null);
const citationCounts = cited.map((publication) => publication.citations ?? 0).sort((a, b) => b - a);

const publishedYears = publications.map((p) => Number(p.year)).filter((year) => Number.isFinite(year));

export const publicationStats = {
  totalCitations: citationCounts.reduce((sum, count) => sum + count, 0),
  papers: publications.filter((publication) => publication.kind === "Conference paper").length,
  /** First-authored conference papers only (the thesis and chapter are sole-authored). */
  leadAuthored: publications.filter((p) => p.kind === "Conference paper" && isLeadAuthor(p)).length,
  hIndex: citationCounts.filter((count, index) => count >= index + 1).length,
  i10Index: citationCounts.filter((count) => count >= 10).length,
  maxCitations: citationCounts[0] ?? 0,
  years: `${Math.min(...publishedYears)}–${Math.max(...publishedYears)}`,
};
