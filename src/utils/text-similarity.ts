const stopwords = new Set([
  "dan",
  "yang",
  "di",
  "ke",
  "dari",
  "untuk",
  "dengan",
  "atau",
  "agar",
  "karena",
  "pada",
  "ini",
  "itu",
  "sebuah",
  "usaha",
  "kedai",
  "kopi",
]);

export function normalizeScenarioText(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !stopwords.has(token));
}

export function calculateJaccardSimilarity(left: string, right: string) {
  const leftSet = new Set(normalizeScenarioText(left));
  const rightSet = new Set(normalizeScenarioText(right));
  if (leftSet.size === 0 && rightSet.size === 0) return 1;
  const intersection = [...leftSet].filter((token) => rightSet.has(token)).length;
  const union = new Set([...leftSet, ...rightSet]).size;
  return intersection / union;
}

export function isScenarioTooSimilar(candidate: string, history: readonly string[], threshold = 0.65) {
  return history.some((text) => calculateJaccardSimilarity(candidate, text) > threshold);
}
