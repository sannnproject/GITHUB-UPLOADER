export function isIOSUserAgent(userAgent: string): boolean {
  return /iphone|ipad|ipod/i.test(userAgent);
}

export function isStandaloneMode(
  matchStandaloneMedia: boolean,
  navigatorStandalone?: boolean
): boolean {
  return matchStandaloneMedia || navigatorStandalone === true;
}
