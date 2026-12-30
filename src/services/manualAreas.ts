// Keep the storage format used by quote_delivery_address and existing zones.
export function areaLines(value: string) {
  return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

export function neighborhoodsFor(zones: string[], postalCode: string) {
  const matches = new Map<string, string | null>();
  for (const zone of zones) {
    const seen = new Set<string>();
    for (const line of areaLines(zone)) {
      if (!line.startsWith(postalCode + ' ')) continue;
      const name = line.slice(6);
      const key = name.toLowerCase();
      if (!name || seen.has(key)) continue;
      seen.add(key);
      // A match in two active zones has no unambiguous delivery fee.
      matches.set(key, matches.has(key) ? null : name);
    }
  }
  return Array.from(matches.values()).filter((name): name is string => !!name)
    .sort((a, b) => a.localeCompare(b, 'es'));
}
