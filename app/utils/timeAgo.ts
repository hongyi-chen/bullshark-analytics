export function timeAgo(dateStr: string): string {
  return timeAgoFromTimestamp(dateStr, Date.now());
}

export function timeAgoFromTimestamp(dateStr: string, nowMs: number): string {
  const then = new Date(dateStr).getTime();
  const diffMs = nowMs - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}
