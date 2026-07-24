/**
 * Anchor ids for headings, and the target of citation links.
 *
 * Both ends of a citation run through this, so a key the citation grammar admits
 * — `[@N_T_Wright2003]` as much as `[@wright2003]` — still lands on its entry.
 */
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
