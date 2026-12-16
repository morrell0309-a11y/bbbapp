export function countGoogleAdsHalfWidth(text: string): number {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    // Full-width / CJK / non-ASCII symbols count as 2 half-width units in Google Ads
    count += code > 255 ? 2 : 1;
  }
  return count;
}

export function countFullWidthChars(text: string): number {
  return Array.from(text).length;
}
