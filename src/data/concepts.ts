export type ConceptId = "valley" | "classic";

export interface Concept {
  id: ConceptId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CLASSIC_BASE = "/concepts/classic";
export const CONCEPT_STORAGE_KEY = "jr-concept";

export const concepts: Concept[] = [
  {
    id: "valley",
    label: "Valley Editorial",
    shortLabel: "A",
    description: "Asymmetric layouts, left rail nav, editorial type"
  },
  {
    id: "classic",
    label: "Classic",
    shortLabel: "B",
    description: "Card grids, sticky bar, centered hero"
  }
];

/** Valley site paths that have a Classic concept mirror (excluding home). */
export const classicInnerPaths = [
  "about",
  "rates",
  "course",
  "course/tour",
  "gallery",
  "clubhouse",
  "tournaments",
  "lessons",
  "contact"
] as const;

export function getActiveConcept(pathname: string): ConceptId {
  if (pathname === CLASSIC_BASE || pathname.startsWith(`${CLASSIC_BASE}/`)) {
    return "classic";
  }
  return "valley";
}

/** Strip the classic prefix so `/concepts/classic/about` → `/about`. */
export function toValleyPath(pathname: string): string {
  const raw = pathname.split("?")[0]?.split("#")[0] ?? pathname;
  const normalized = raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;

  if (normalized === CLASSIC_BASE) return "/";
  if (normalized.startsWith(`${CLASSIC_BASE}/`)) {
    return normalized.slice(CLASSIC_BASE.length) || "/";
  }
  return normalized || "/";
}

/** Map any path into the given concept’s URL space. */
export function toConceptPath(pathname: string, concept: ConceptId): string {
  const valley = toValleyPath(pathname);
  if (concept === "valley") return valley;
  if (valley === "/") return CLASSIC_BASE;
  return `${CLASSIC_BASE}${valley}`;
}

/**
 * Prefix an internal href for the active concept.
 * Leaves external/hash/tel/mailto and static asset paths alone.
 */
export function conceptHref(href: string, concept: ConceptId): string {
  if (
    !href.startsWith("/") ||
    href.startsWith("//") ||
    href.startsWith("/images") ||
    href.startsWith("/logo") ||
    href.startsWith("/favicon") ||
    href.startsWith("/_astro")
  ) {
    return href;
  }

  return toConceptPath(href, concept);
}
