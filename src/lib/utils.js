/**
 * Joins truthy class name strings without pulling in an external dependency.
 * Accepts strings, booleans, null, or undefined.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
