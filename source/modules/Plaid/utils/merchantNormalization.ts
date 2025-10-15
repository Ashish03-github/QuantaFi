/**
 * Merchant Name Normalization Utility
 * Standardizes merchant names for consistent display and duplicate detection
 * Examples:
 * - "STARBUCKS #1234" → "Starbucks"
 * - "AMAZON.COM*123456" → "Amazon"
 * - "WAL-MART SUPER CENTER" → "Walmart"
 */

export interface MerchantNormalizationResult {
  originalName: string;
  normalizedName: string;
  wasNormalized: boolean;
  category?: string;
}

/**
 * Common merchant name mappings
 */
const MERCHANT_MAPPINGS: Record<string, string> = {
  // Retail
  'WAL-MART': 'Walmart',
  'WAL MART': 'Walmart',
  WALMART: 'Walmart',
  TARGET: 'Target',
  'WHOLE FOODS': 'Whole Foods',
  'TRADER JOE': 'Trader Joe\'s',
  COSTCO: 'Costco',
  'SAM\'S CLUB': 'Sam\'s Club',
  SAMS: 'Sam\'s Club',

  // Restaurants/Coffee
  STARBUCKS: 'Starbucks',
  'DUNKIN DONUTS': 'Dunkin\'',
  DUNKIN: 'Dunkin\'',
  MCDONALD: 'McDonald\'s',
  'BURGER KING': 'Burger King',
  'TACO BELL': 'Taco Bell',
  CHIPOTLE: 'Chipotle',
  SUBWAY: 'Subway',
  'PANERA BREAD': 'Panera Bread',

  // Online Services
  AMAZON: 'Amazon',
  AMZN: 'Amazon',
  NETFLIX: 'Netflix',
  SPOTIFY: 'Spotify',
  APPLE: 'Apple',
  ITUNES: 'Apple iTunes',
  GOOGLE: 'Google',
  MICROSOFT: 'Microsoft',
  'DROPBOX': 'Dropbox',

  // Gas Stations
  SHELL: 'Shell',
  CHEVRON: 'Chevron',
  EXXON: 'Exxon',
  MOBIL: 'Mobil',
  BP: 'BP',
  ARCO: 'ARCO',
  '76': '76 Gas',

  // Utilities
  'ATT': 'AT&T',
  VERIZON: 'Verizon',
  'T-MOBILE': 'T-Mobile',
  TMOBILE: 'T-Mobile',
  COMCAST: 'Comcast',
  XFINITY: 'Xfinity',

  // Banking
  'BANK OF AMERICA': 'Bank of America',
  'BOA': 'Bank of America',
  'CHASE': 'Chase',
  'WELLS FARGO': 'Wells Fargo',
  'CITI': 'Citibank',
  'US BANK': 'U.S. Bank',
};

/**
 * Remove common prefixes and suffixes from merchant names
 */
const cleanMerchantName = (name: string): string => {
  let cleaned = name;

  // Remove common patterns
  const patternsToRemove = [
    /\s*#\d+/g, // Store numbers: #1234
    /\s*\*\d+/g, // Reference numbers: *123456
    /\s*-\s*\d+/g, // Dash numbers: - 1234
    /\s*\d{3,}$/g, // Trailing numbers (3+ digits)
    /\s+INC\.?$/i, // INC or INC.
    /\s+LLC\.?$/i, // LLC or LLC.
    /\s+CO\.?$/i, // CO or CO.
    /\s+CORP\.?$/i, // CORP or CORP.
    /\s+LTD\.?$/i, // LTD or LTD.
    /\s+LP\.?$/i, // LP or LP.
    /\.COM$/i, // .COM
    /\s+STORES?$/i, // STORE or STORES
    /\s+SUPER\s+CENTER/i, // SUPER CENTER
    /\s+CENTER$/i, // CENTER
    /\s+SQ\s*\*\s*/i, // Square payment: SQ *
    /\s+TST\s*\*\s*/i, // Toast payment: TST *
    /\s+SPY\s*\*\s*/i, // Spotify/other services
    /^(TST|SQ|SPY|STRIPE|PYMT)\s*\*\s*/i, // Payment processors
  ];

  patternsToRemove.forEach(pattern => {
    cleaned = cleaned.replace(pattern, '');
  });

  // Remove extra whitespace and trim
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
};

/**
 * Capitalize words properly
 */
const capitalizeWords = (text: string): string => {
  // Words that should stay lowercase (articles, conjunctions, prepositions)
  const lowercaseWords = new Set([
    'a',
    'an',
    'and',
    'at',
    'but',
    'by',
    'for',
    'in',
    'of',
    'on',
    'or',
    'the',
    'to',
    'with',
  ]);

  return text
    .toLowerCase()
    .split(' ')
    .map((word, index) => {
      // Always capitalize first word
      if (index === 0) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }

      // Keep lowercase for articles/prepositions
      if (lowercaseWords.has(word)) {
        return word;
      }

      // Capitalize other words
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

/**
 * Find best matching merchant from known mappings
 */
const findMerchantMapping = (name: string): string | null => {
  const upperName = name.toUpperCase();

  // Check for exact match first
  if (MERCHANT_MAPPINGS[upperName]) {
    return MERCHANT_MAPPINGS[upperName];
  }

  // Check for partial matches
  for (const [key, value] of Object.entries(MERCHANT_MAPPINGS)) {
    if (upperName.includes(key) || key.includes(upperName)) {
      return value;
    }
  }

  return null;
};

/**
 * Normalize merchant name
 */
export const normalizeMerchantName = (
  merchantName: string,
): MerchantNormalizationResult => {
  const originalName = merchantName;

  if (!merchantName || merchantName.trim() === '') {
    return {
      originalName,
      normalizedName: 'Unknown Merchant',
      wasNormalized: true,
    };
  }

  // Step 1: Clean the name (remove numbers, suffixes, etc.)
  let normalized = cleanMerchantName(merchantName);

  // Step 2: Check for known merchant mappings
  const mapping = findMerchantMapping(normalized);
  if (mapping) {
    return {
      originalName,
      normalizedName: mapping,
      wasNormalized: true,
    };
  }

  // Step 3: Capitalize properly
  normalized = capitalizeWords(normalized);

  // Step 4: Final cleanup
  normalized = normalized.trim();

  // If we ended up with empty string, use original
  if (normalized === '') {
    normalized = capitalizeWords(merchantName);
  }

  return {
    originalName,
    normalizedName: normalized,
    wasNormalized: normalized !== originalName,
  };
};

/**
 * Normalize multiple merchant names
 */
export const normalizeMerchantNames = (
  names: string[],
): MerchantNormalizationResult[] => {
  return names.map(name => normalizeMerchantName(name));
};

/**
 * Group transactions by normalized merchant name
 */
export const groupByMerchant = <T extends {name: string}>(
  items: T[],
): Map<string, T[]> => {
  const grouped = new Map<string, T[]>();

  items.forEach(item => {
    const {normalizedName} = normalizeMerchantName(item.name);

    if (!grouped.has(normalizedName)) {
      grouped.set(normalizedName, []);
    }

    grouped.get(normalizedName)!.push(item);
  });

  return grouped;
};

/**
 * Check if two merchant names are likely the same
 */
export const areMerchantsSimilar = (
  name1: string,
  name2: string,
  threshold: number = 0.8,
): boolean => {
  const normalized1 = normalizeMerchantName(name1).normalizedName.toLowerCase();
  const normalized2 = normalizeMerchantName(name2).normalizedName.toLowerCase();

  // Exact match
  if (normalized1 === normalized2) {
    return true;
  }

  // One contains the other
  if (normalized1.includes(normalized2) || normalized2.includes(normalized1)) {
    return true;
  }

  // Calculate simple similarity (words in common)
  const words1 = new Set(normalized1.split(' '));
  const words2 = new Set(normalized2.split(' '));

  const intersection = [...words1].filter(word => words2.has(word));
  const union = new Set([...words1, ...words2]);

  const similarity = intersection.length / union.size;

  return similarity >= threshold;
};

/**
 * Add custom merchant mapping (can be extended by user preferences)
 */
export const addMerchantMapping = (original: string, normalized: string): void => {
  MERCHANT_MAPPINGS[original.toUpperCase()] = normalized;
};

/**
 * Get all merchant mappings (for debugging/display)
 */
export const getAllMappings = (): Record<string, string> => {
  return {...MERCHANT_MAPPINGS};
};

export default {
  normalizeMerchantName,
  normalizeMerchantNames,
  groupByMerchant,
  areMerchantsSimilar,
  addMerchantMapping,
  getAllMappings,
};

