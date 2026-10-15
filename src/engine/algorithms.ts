// Core String Similarity, Phonetic Normalization & Date Algorithms

/**
 * Standard Jaro-Winkler Similarity Metric (0.0 to 1.0)
 * Ideal for short name and string matching with prefix scaling
 */
export function jaroWinklerSimilarity(s1: string, s2: string): number {
  const str1 = (s1 || '').trim().toLowerCase();
  const str2 = (s2 || '').trim().toLowerCase();

  if (str1 === str2) return 1.0;
  if (!str1.length || !str2.length) return 0.0;

  const matchDistance = Math.floor(Math.max(str1.length, str2.length) / 2) - 1;
  const s1Matches = new Array(str1.length).fill(false);
  const s2Matches = new Array(str2.length).fill(false);

  let matches = 0;
  for (let i = 0; i < str1.length; i++) {
    const start = Math.max(0, i - matchDistance);
    const end = Math.min(i + matchDistance + 1, str2.length);

    for (let j = start; j < end; j++) {
      if (!s2Matches[j] && str1[i] === str2[j]) {
        s1Matches[i] = true;
        s2Matches[j] = true;
        matches++;
        break;
      }
    }
  }

  if (matches === 0) return 0.0;

  let transpositions = 0;
  let k = 0;
  for (let i = 0; i < str1.length; i++) {
    if (s1Matches[i]) {
      while (!s2Matches[k]) {
        k++;
      }
      if (str1[i] !== str2[k]) {
        transpositions++;
      }
      k++;
    }
  }

  const jaro =
    (matches / str1.length +
      matches / str2.length +
      (matches - transpositions / 2) / matches) /
    3;

  // Winkler prefix scaling (up to 4 characters prefix bonus, p = 0.1)
  let prefix = 0;
  for (let i = 0; i < Math.min(4, Math.min(str1.length, str2.length)); i++) {
    if (str1[i] === str2[i]) {
      prefix++;
    } else {
      break;
    }
  }

  return jaro + prefix * 0.1 * (1 - jaro);
}

/**
 * Levenshtein Edit Distance Calculation
 */
export function levenshteinDistance(a: string, b: string): number {
  const s1 = (a || '').toLowerCase();
  const s2 = (b || '').toLowerCase();
  const matrix: number[][] = [];

  for (let i = 0; i <= s1.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= s2.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[s1.length][s2.length];
}

/**
 * Phonetic & Transliteration Normalizer for Emirates Cross-System Names
 * Handles Arabic variations, hyphenations, honorifics, and spacing differences
 */
export function normalizeEmployeeName(name: string): string {
  if (!name) return '';

  let n = name
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip common airline titles & honorifics
  n = n.replace(/\b(capt|captain|fo|eng|engineer|mr|ms|mrs|dr)\b/g, '').trim();

  // Standardize Arabic name variants common in UAE/GCC
  n = n
    .replace(/\b(mohammed|mohammad|mohamad|mohamed|mohd|muhamed)\b/g, 'muhammad')
    .replace(/\b(ahmed|ahmet)\b/g, 'ahmad')
    .replace(/\b(fatima|fatma|fatimah|fa6ma)\b/g, 'fatima')
    .replace(/\b(mariam|maryam)\b/g, 'maryam')
    .replace(/\b(al\s+|el\s+|al-|el-)/g, 'al')
    .replace(/\b(abdel|abdul|abd\s+al|abd-el)\b/g, 'abdul')
    .replace(/\b(sheikh|shaikh)\b/g, 'shaikh')
    .replace(/\b(khalid|khaled)\b/g, 'khalid')
    .replace(/\b(tariq|tareq)\b/g, 'tariq')
    .replace(/\b(rashed|rashid)\b/g, 'rashid')
    .replace(/\b(nasser|nasir)\b/g, 'nasser')
    .replace(/\b(salem|salim)\b/g, 'salim')
    .replace(/\b(mansoor|mansur|mansour)\b/g, 'mansoor');

  return n.replace(/\s+/g, ' ').trim();
}

/**
 * Universal Date Normalizer (Converts DD/MM/YYYY, MM-DD-YYYY, YYYY-MM-DD to YYYY-MM-DD)
 */
export function normalizeDate(dateStr: string): string {
  if (!dateStr) return '';
  const clean = dateStr.trim();

  // Already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return clean;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = clean.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmyMatch) {
    const d = dmyMatch[1].padStart(2, '0');
    const m = dmyMatch[2].padStart(2, '0');
    const y = dmyMatch[3];
    return `${y}-${m}-${d}`;
  }

  // YYYY/MM/DD
  const ymdSlash = clean.match(/^(\d{4})[\/](\d{1,2})[\/](\d{1,2})$/);
  if (ymdSlash) {
    const y = ymdSlash[1];
    const m = ymdSlash[2].padStart(2, '0');
    const d = ymdSlash[3].padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  return clean;
}
