/** Domain identifiers for the two property co-owners (spec glossary). */
export type Owner = "KEVIN" | "BEATRIZ";

export const KEVIN: Owner = "KEVIN";
export const BEATRIZ: Owner = "BEATRIZ";

export function otherOwner(owner: Owner): Owner {
  return owner === KEVIN ? BEATRIZ : KEVIN;
}