export const levenshteinDistance = (str1: string, str2: string): number => {
  const len1 = str1.length;
  const len2 = str2.length;

  const dp: number[][] = Array(len1 + 1)
    .fill(null)
    .map(() => Array(len2 + 1).fill(0));

  for (let i = 0; i <= len1; i++) {
    dp[i][0] = i;
  }
  for (let j = 0; j <= len2; j++) {
    dp[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + 1,
        );
      }
    }
  }

  return dp[len1][len2];
};

export const calculateSimilarity = (str1: string, str2: string): number => {
  if (str1 === str2) return 100;
  if (str1.length === 0 || str2.length === 0) return 0;

  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
  const maxLength = Math.max(str1.length, str2.length);

  const similarity = ((maxLength - distance) / maxLength) * 100;

  return Math.max(0, Math.min(100, similarity));
};


export const isSimilar = (
  str1: string,
  str2: string,
  threshold: number = 80,
): boolean => {
  return calculateSimilarity(str1, str2) >= threshold;
};

export const findBestMatch = (
  target: string,
  candidates: string[],
  minSimilarity: number = 70,
): { match: string; similarity: number } | null => {
  let bestMatch: string | null = null;
  let bestSimilarity = 0;

  for (const candidate of candidates) {
    const similarity = calculateSimilarity(target, candidate);

    if (similarity > bestSimilarity && similarity >= minSimilarity) {
      bestMatch = candidate;
      bestSimilarity = similarity;
    }
  }

  if (bestMatch === null) {
    return null;
  }

  return {
    match: bestMatch,
    similarity: bestSimilarity,
  };
};

export const findAllMatches = (
  target: string,
  candidates: string[],
  minSimilarity: number = 70,
): Array<{ match: string; similarity: number }> => {
  const matches: Array<{ match: string; similarity: number }> = [];

  for (const candidate of candidates) {
    const similarity = calculateSimilarity(target, candidate);

    if (similarity >= minSimilarity) {
      matches.push({
        match: candidate,
        similarity,
      });
    }
  }

  return matches.sort((a, b) => b.similarity - a.similarity);
};

export const jaroWinklerSimilarity = (str1: string, str2: string): number => {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();

  if (s1 === s2) return 100;
  if (s1.length === 0 || s2.length === 0) return 0;

  const matchWindow = Math.floor(Math.max(s1.length, s2.length) / 2) - 1;
  const s1Matches = new Array(s1.length).fill(false);
  const s2Matches = new Array(s2.length).fill(false);

  let matches = 0;
  let transpositions = 0;

  for (let i = 0; i < s1.length; i++) {
    const start = Math.max(0, i - matchWindow);
    const end = Math.min(i + matchWindow + 1, s2.length);

    for (let j = start; j < end; j++) {
      if (s2Matches[j] || s1[i] !== s2[j]) continue;
      s1Matches[i] = true;
      s2Matches[j] = true;
      matches++;
      break;
    }
  }

  if (matches === 0) return 0;

  let k = 0;
  for (let i = 0; i < s1.length; i++) {
    if (!s1Matches[i]) continue;
    while (!s2Matches[k]) k++;
    if (s1[i] !== s2[k]) transpositions++;
    k++;
  }

  const jaro =
    (matches / s1.length +
      matches / s2.length +
      (matches - transpositions / 2) / matches) /
    3;

  let prefix = 0;
  for (let i = 0; i < Math.min(4, Math.min(s1.length, s2.length)); i++) {
    if (s1[i] === s2[i]) prefix++;
    else break;
  }

  return (jaro + prefix * 0.1 * (1 - jaro)) * 100;
};


export const calculateCombinedSimilarity = (
  str1: string,
  str2: string,
  weights: { levenshtein?: number; jaroWinkler?: number } = {},
): number => {
  const defaultWeights = {
    levenshtein: weights.levenshtein ?? 0.6,
    jaroWinkler: weights.jaroWinkler ?? 0.4,
  };

  const levenshteinSim = calculateSimilarity(str1, str2);
  const jaroWinklerSim = jaroWinklerSimilarity(str1, str2);

  const combined =
    levenshteinSim * defaultWeights.levenshtein +
    jaroWinklerSim * defaultWeights.jaroWinkler;

  return Math.min(100, Math.max(0, combined));
};

export const tokenSimilarity = (str1: string, str2: string): number => {
  const tokens1 = new Set(
    str1
      .toLowerCase()
      .split(/\s+/)
      .filter(t => t.length > 0),
  );
  const tokens2 = new Set(
    str2
      .toLowerCase()
      .split(/\s+/)
      .filter(t => t.length > 0),
  );

  if (tokens1.size === 0 || tokens2.size === 0) return 0;

  const intersection = new Set([...tokens1].filter(x => tokens2.has(x)));
  const union = new Set([...tokens1, ...tokens2]);

  return (intersection.size / union.size) * 100;
};

export const phoneticSimilarity = (str1: string, str2: string): number => {
  const phonetic = (str: string): string => {
    return str
      .toLowerCase()
      .replace(/[aeiou]/g, '')
      .replace(/[^a-z]/g, '')
      .replace(/(.)\1+/g, '$1');
  };

  const p1 = phonetic(str1);
  const p2 = phonetic(str2);

  return calculateSimilarity(p1, p2);
};

export const smartFuzzyMatch = (
  str1: string,
  str2: string,
): { similarity: number; method: string } => {
  const methods = {
    levenshtein: calculateSimilarity(str1, str2),
    jaroWinkler: jaroWinklerSimilarity(str1, str2),
    token: tokenSimilarity(str1, str2),
    phonetic: phoneticSimilarity(str1, str2),
  };

  let bestMethod = 'levenshtein';
  let bestScore = methods.levenshtein;

  for (const [method, score] of Object.entries(methods)) {
    if (score > bestScore) {
      bestScore = score;
      bestMethod = method;
    }
  }

  return {
    similarity: bestScore,
    method: bestMethod,
  };
};

export default {
  levenshteinDistance,
  calculateSimilarity,
  isSimilar,
  findBestMatch,
  findAllMatches,
  jaroWinklerSimilarity,
  calculateCombinedSimilarity,
  tokenSimilarity,
  phoneticSimilarity,
  smartFuzzyMatch,
};

