export interface MerchantNormalizationResult {
  originalName: string;
  normalizedName: string;
  wasNormalized: boolean;
  category?: string;
}

const MERCHANT_MAPPINGS: Record<string, string> = {
  'WAL-MART': 'Walmart',
  'WAL MART': 'Walmart',
  WALMART: 'Walmart',
  TARGET: 'Target',
  'WHOLE FOODS': 'Whole Foods',
  'TRADER JOE': 'Trader Joe\'s',
  COSTCO: 'Costco',
  'SAM\'S CLUB': 'Sam\'s Club',
  SAMS: 'Sam\'s Club',

  STARBUCKS: 'Starbucks',
  'DUNKIN DONUTS': 'Dunkin\'',
  DUNKIN: 'Dunkin\'',
  MCDONALD: 'McDonald\'s',
  'BURGER KING': 'Burger King',
  'TACO BELL': 'Taco Bell',
  CHIPOTLE: 'Chipotle',
  SUBWAY: 'Subway',
  'PANERA BREAD': 'Panera Bread',

  AMAZON: 'Amazon',
  AMZN: 'Amazon',
  NETFLIX: 'Netflix',
  SPOTIFY: 'Spotify',
  APPLE: 'Apple',
  ITUNES: 'Apple iTunes',
  GOOGLE: 'Google',
  MICROSOFT: 'Microsoft',
  'DROPBOX': 'Dropbox',

  SHELL: 'Shell',
  CHEVRON: 'Chevron',
  EXXON: 'Exxon',
  MOBIL: 'Mobil',
  BP: 'BP',
  ARCO: 'ARCO',
  '76': '76 Gas',

  'ATT': 'AT&T',
  VERIZON: 'Verizon',
  'T-MOBILE': 'T-Mobile',
  TMOBILE: 'T-Mobile',
  COMCAST: 'Comcast',
  XFINITY: 'Xfinity',

  'BANK OF AMERICA': 'Bank of America',
  'BOA': 'Bank of America',
  'CHASE': 'Chase',
  'WELLS FARGO': 'Wells Fargo',
  'CITI': 'Citibank',
  'US BANK': 'U.S. Bank',
};

const cleanMerchantName = (name: string): string => {
  let cleaned = name;

  const patternsToRemove = [
    /\s*#\d+/g,
    /\s*\*\d+/g,
    /\s*-\s*\d+/g,
    /\s*\d{3,}$/g,
    /\s+INC\.?$/i,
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

  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
};

const capitalizeWords = (text: string): string => {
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
      if (index === 0) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }

      if (lowercaseWords.has(word)) {
        return word;
      }

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

const findMerchantMapping = (name: string): string | null => {
  const upperName = name.toUpperCase();

  if (MERCHANT_MAPPINGS[upperName]) {
    return MERCHANT_MAPPINGS[upperName];
  }

  for (const [key, value] of Object.entries(MERCHANT_MAPPINGS)) {
    if (upperName.includes(key) || key.includes(upperName)) {
      return value;
    }
  }

  return null;
};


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

  let normalized = cleanMerchantName(merchantName);

  const mapping = findMerchantMapping(normalized);
  if (mapping) {
    return {
      originalName,
      normalizedName: mapping,
      wasNormalized: true,
    };
  }

  normalized = capitalizeWords(normalized);

  normalized = normalized.trim();

  if (normalized === '') {
    normalized = capitalizeWords(merchantName);
  }

  return {
    originalName,
    normalizedName: normalized,
    wasNormalized: normalized !== originalName,
  };
};

export const normalizeMerchantNames = (
  names: string[],
): MerchantNormalizationResult[] => {
  return names.map(name => normalizeMerchantName(name));
};

export const groupByMerchant = <T extends { name: string }>(
  items: T[],
): Map<string, T[]> => {
  const grouped = new Map<string, T[]>();

  items.forEach(item => {
    const { normalizedName } = normalizeMerchantName(item.name);

    if (!grouped.has(normalizedName)) {
      grouped.set(normalizedName, []);
    }

    grouped.get(normalizedName)!.push(item);
  });

  return grouped;
};

export const areMerchantsSimilar = (
  name1: string,
  name2: string,
  threshold: number = 0.8,
): boolean => {
  const normalized1 = normalizeMerchantName(name1).normalizedName.toLowerCase();
  const normalized2 = normalizeMerchantName(name2).normalizedName.toLowerCase();

  if (normalized1 === normalized2) {
    return true;
  }

  if (normalized1.includes(normalized2) || normalized2.includes(normalized1)) {
    return true;
  }

  const words1 = new Set(normalized1.split(' '));
  const words2 = new Set(normalized2.split(' '));

  const intersection = [...words1].filter(word => words2.has(word));
  const union = new Set([...words1, ...words2]);

  const similarity = intersection.length / union.size;

  return similarity >= threshold;
};

export const addMerchantMapping = (original: string, normalized: string): void => {
  MERCHANT_MAPPINGS[original.toUpperCase()] = normalized;
};

export const getAllMappings = (): Record<string, string> => {
  return { ...MERCHANT_MAPPINGS };
};

export default {
  normalizeMerchantName,
  normalizeMerchantNames,
  groupByMerchant,
  areMerchantsSimilar,
  addMerchantMapping,
  getAllMappings,
};

