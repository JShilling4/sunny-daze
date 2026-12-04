const HONEYPOT_LABELS = ["Website", "Fax number", "Company name"] as const;

function randomFieldName(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (byte) => byte.toString(36))
    .join("")
    .slice(0, 10);
  return `f_${suffix}`;
}

export interface HoneypotField {
  name: string;
  label: string;
  value: string;
}

export function createHoneypotFields(count = 2): HoneypotField[] {
  const labels = [...HONEYPOT_LABELS].sort(() => Math.random() - 0.5);
  return Array.from({ length: count }, (_, index) => ({
    name: randomFieldName(),
    label: labels[index % labels.length]!,
    value: "",
  }));
}
