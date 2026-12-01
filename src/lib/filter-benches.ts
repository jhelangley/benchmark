import type { Bench, Filters, TriState } from "@/types/bench";

/*
Checks one yes/no attribute against what the user asked for.
- "any": always passes (the user hasn't filtered on this).
- "yes": passes only if the value is exactly true.
- "no": passes only if the value is exactly false.
Unknown values (null) fail both "yes" and "no", because we can't
promise either. Change that rule here if the team decides otherwise.
*/

function matches(value: boolean | null, wanted: TriState): boolean {
    if (wanted === "any") return true
    if (wanted === "yes") return value === true
    return value === false //no: unknown (null) does not match
}

/*
Returns only the benches that pass every active filter.
A bench is kept only if all conditions are true; filters set to "any"
never remove anything. Returns a new array and leaves the input unchanged.
*/

export function filterBenches(benches: Bench[], f: Filters): Bench[] {
  return benches.filter(
    (b) =>
      (f.light === "any" || b.light === f.light) &&
      matches(b.backrest, f.backrest) &&
      matches(b.armrest, f.armrest) &&
      matches(b.stepFree, f.stepFree) &&
      matches(b.drinkingWaterNearby, f.drinkingWater) &&
      matches(b.cafeNearby, f.nearCafe)
  );
}

// the ways the results can be ordered
export type SortKey = "distance" | "name";


/*
Returns a sorted copy of the benches.
- "distance": nearest first.
- "name": alphabetical, A to Z.
Copies the array first because .sort() changes the array it's called on.
*/
export function sortBenches(benches: Bench[], key: SortKey): Bench[] {
  return [...benches].sort((a, b) =>
    key === "distance" ? a.distanceMetres - b.distanceMetres : a.name.localeCompare(b.name)
  );
}