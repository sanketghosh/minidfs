export function parseUserAgent(userAgent?: string | null) {
  if (!userAgent) return "Unknown Device";
  if (userAgent.includes("Chrome")) return "Google Chrome";
  if (userAgent.includes("Safari") && !userAgent.includes("Chrome"))
    return "Safari";
  if (userAgent.includes("Firefox")) return "Mozilla Firefox";
  if (userAgent.includes("Edge")) return "Microsoft Edge";
  return userAgent.slice(0, 30);
}
