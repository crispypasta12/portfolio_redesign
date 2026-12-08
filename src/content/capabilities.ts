// Service lines shown in the "// capabilities" section.
// `id` becomes an anchor (capability-<id>) so other sections can deep-link to a card.
// Every "proof" line points at evidence already on this site, the CV, or a live link.

export type CapabilityIcon = "chip" | "signal" | "cloud" | "shield" | "test" | "box";

export type Capability = {
  id: string;
  /** Where this sits in the device stack, from silicon up to the box. */
  layer: string;
  icon: CapabilityIcon;
  title: string;
  outcome: string;
  included: string[];
  deliverables: string[];
  tools: string[];
  proof: { text: string; href: string; label: string; external?: boolean };
};

export const capabilities: Capability[] = [
  {
    id: "firmware",
    layer: "Silicon",
    icon: "chip",
    title: "Firmware & Board Bring-Up",
    outcome: "New silicon to a board that boots, sleeps, and talks.",
    included: [
      "BSP and drivers: UART, SPI, I2C, CAN, ADC, GPIO, PWM, timers",
      "Clock trees and PLL configuration, DMA in normal and circular modes",
      "Power domains and sleep / deep-sleep / standby transitions",
      "Bootloader init sequences and HALs portable across MCU variants",
      "FreeRTOS task architecture, watchdog recovery, power state machines",
    ],
    deliverables: ["Bootable BSP and driver set", "HAL and driver API docs", "BSP integration guide"],
    tools: ["STM32", "Silicon Labs", "FreeRTOS", "J-Link / ST-Link", "Logic analyzer"],
    proof: {
      text: "BSPs and drivers built from the ground up on STM32 and Silicon Labs at Milwaukee Tool.",
      href: "#experience",
      label: "Experience",
    },
  },
  {
    id: "connectivity",
    layer: "Link",
    icon: "signal",
    title: "Connectivity & Field Telemetry",
    outcome: "Devices that keep their data when the network doesn't.",
    included: [
      "BLE advertising, scan-only modes, and stack integration",
      "Cellular AT-command drivers on Quectel modules (LTE-M / NB-IoT)",
      "GNSS parsing and CAN bus integration",
      "MQTT and HTTPS over TLS",
      "Store-and-forward buffering, retry, and batching strategies",
    ],
    deliverables: ["Radio and modem drivers", "Buffered uplink with retry policy", "Packet framing spec"],
    tools: ["BLE", "Quectel", "GNSS", "CAN", "MQTT"],
    proof: {
      text: "BLE scan-only mode and DMA UART passthrough on the STM32 WBA55.",
      href: "#work",
      label: "Signature Work",
    },
  },
  {
    id: "cloud",
    layer: "Cloud",
    icon: "cloud",
    title: "Cloud Integration & OTA",
    outcome: "A fleet you can see, update, and trust.",
    included: [
      "AWS IoT Core ingestion over MQTT / HTTPS",
      "Device shadows and certificate provisioning",
      "OTA update flows",
      "Telemetry storage and querying (Athena)",
      "Dashboards and field-monitoring tools that make a deployment legible",
    ],
    deliverables: ["Device-to-cloud pipeline", "OTA update flow", "Monitoring dashboard"],
    tools: ["AWS IoT Core", "MQTT", "Athena", "Python"],
    proof: {
      text: "IoT Data Logger: BLE to local buffer to cellular to AWS ingestion.",
      href: "#work",
      label: "Signature Work",
    },
  },
  {
    id: "security",
    layer: "Trust",
    icon: "shield",
    title: "Secure Firmware & Device Hardening",
    outcome: "Hardware you can put in a customer's hands.",
    included: [
      "TLS on constrained devices",
      "Certificate-based device provisioning",
      "Security threat modeling for connected devices",
      "Firmware malware detection research (deep transfer learning)",
    ],
    deliverables: ["Device threat model", "Credential provisioning flow", "Hardening review"],
    tools: ["TLS / X.509", "AWS IoT certificates", "Threat modeling"],
    proof: {
      text: "IEEE-published research on firmware malware detection for smart inverters.",
      href: "#publications",
      label: "Research",
    },
  },
  {
    id: "testing",
    layer: "Validation",
    icon: "test",
    title: "Test Automation & HIL",
    outcome: "Catch regressions before the field does.",
    included: [
      "PyTest and GoogleTest suites",
      "Jenkins regression across BLE, cellular, GNSS, and CAN",
      "Hardware-in-the-loop testbeds",
      "Power-consumption measurement and GNSS simulation",
      "Code coverage and static analysis in CI",
    ],
    deliverables: ["Regression suite wired into CI", "Hardware test fixtures", "Test reports"],
    tools: ["PyTest", "GoogleTest", "Jenkins", "Python"],
    proof: {
      text: "Introduced GoogleTest as the first structured unit-testing layer on the platform team.",
      href: "#work",
      label: "Signature Work",
    },
  },
  {
    id: "enclosure",
    layer: "Enclosure",
    icon: "box",
    title: "Enclosure Design & Small-Batch Production",
    outcome: "From a printed first article to a few hundred units.",
    included: [
      "Parametric enclosure, fixture, and jig design",
      "FDM production and material selection",
      "Tolerance and fit iteration, finishing",
      "Repeatable batch runs",
    ],
    deliverables: ["Enclosure fitted to your board", "Test fixtures and jigs", "Small-batch production"],
    tools: ["Bambu Lab P1S", "FDM", "Parametric CAD"],
    proof: {
      text: "Runs a 3D printing practice, including a 300-unit production order.",
      href: "https://www.layercade.com",
      label: "Layercade",
      external: true,
    },
  },
];
