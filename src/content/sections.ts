// Single source of truth for anchor ids and nav entries.
// Desktop nav, mobile nav, and scroll-spy all read from this list.
// Order here is nav order; page order is set in portfolio-page.tsx.
// `inNav: false` keeps an anchor id alive (old links still work) without listing it in the nav.

export type SiteSection = {
  id: string;
  label: string;
  inNav: boolean;
};

export const siteSections: readonly SiteSection[] = [
  { id: "hero", label: "Home", inNav: true },
  { id: "capabilities", label: "Capabilities", inNav: true },
  { id: "stack", label: "Stack", inNav: false },
  { id: "work", label: "Work", inNav: true },
  { id: "fabrication", label: "Fabrication", inNav: true },
  { id: "experience", label: "Experience", inNav: true },
  { id: "about", label: "About", inNav: true },
  { id: "publications", label: "Research", inNav: true },
  { id: "contact", label: "Contact", inNav: true },
  // Kept as an anchor so existing #hobbies links still land; no longer in the nav.
  { id: "hobbies", label: "Off the clock", inNav: false },
];

export const navSections = siteSections.filter((section) => section.inNav);
export const navSectionIds = navSections.map((section) => section.id);
