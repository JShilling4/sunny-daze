/** True only for boolean true or the string "true". */
export function isSiteLive(value: string | boolean | undefined): boolean {
  return value === true || value === "true";
}
