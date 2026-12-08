// Service lines shown in the "// capabilities" section.
// `id` becomes an anchor (capability-<id>) so other sections can deep-link to a card.

export type Capability = {
  id: string;
  title: string;
  outcome: string;
  included: string[];
  /** Optional cross-link rendered at the bottom of the card. */
  link?: { href: string; label: string };
};

export const capabilities: Capability[] = [
  {
    id: "firmware",
    title: "Firmware & Board Bring-Up",
    outcome: "New silicon to a board that boots, sleeps, and talks.",
    included: [
      "BSP and peripheral drivers (UART, SPI, I2C, CAN, ADC, GPIO, timers)",
      "Clock-tree configuration and DMA",
      "Power-domain management",
      "Bootloaders",
      "FreeRTOS architecture",
    ],
  },
  {
    id: "connectivity",
    title: "Connectivity & Field Telemetry",
    outcome: "Devices that keep their data when the network doesn't.",
    included: [
      "BLE: advertising, scan-only modes, stack integration",
      "Cellular (LTE-M / NB-IoT on Quectel modules), GNSS, CAN",
      "MQTT and HTTPS over TLS",
      "Store-and-forward buffering, retry and batching strategies",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Integration & OTA",
    outcome: "A fleet you can see, update, and trust.",
    included: [
      "AWS IoT Core ingestion and device shadows",
      "OTA update flows",
      "Provisioning",
      "Dashboards that make a deployment legible",
    ],
  },
  {
    id: "security",
    title: "Secure Firmware & Device Hardening",
    outcome: "Hardware you can put in a customer's hands.",
    included: [
      "TLS on constrained devices",
      "Certificate-based device provisioning",
      "Security threat modeling",
      "Published IEEE research on firmware malware detection",
    ],
    link: { href: "#publications", label: "See the research" },
  },
  {
    id: "testing",
    title: "Test Automation & HIL",
    outcome: "Catch regressions before the field does.",
    included: [
      "PyTest and GoogleTest suites",
      "Jenkins regression across BLE / cellular / GNSS / CAN",
      "Hardware-in-the-loop testbeds",
      "Power-consumption measurement, GNSS simulation",
    ],
  },
  {
    id: "enclosure",
    title: "Enclosure Design & Small-Batch Production",
    outcome: "From a printed first article to a few hundred units.",
    included: [
      "Parametric enclosure and fixture design",
      "FDM production and material selection",
      "Tolerance and fit iteration, finishing",
      "Repeatable batch runs",
    ],
    link: { href: "#fabrication", label: "See the fabrication work" },
  },
];
