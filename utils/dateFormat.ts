export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString();
}
