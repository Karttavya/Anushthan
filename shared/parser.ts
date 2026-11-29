import { SAMAGRI_CATALOG } from './catalog';
import { ParsedLineResult, SamagriItem } from './types';

function extractQty(line: string): number {
  const lowered = line.toLowerCase();
  if (lowered.includes('sawa kilo') || lowered.includes('1.25')) return 2;
  const match = lowered.match(/\b(\d+)\b/);
  if (!match) return 1;
  const n = Number.parseInt(match[1], 10);
  // Treat ritual blade/piece counts like "doobi 21" or "supari 11" as 1 bundle unless small multiplier
  if (n >= 11 && (lowered.includes('doobi') || lowered.includes('durva') || lowered.includes('supari') || lowered.includes('kamalgatta'))) {
    return 1;
  }
  return Math.min(Math.max(n, 1), 10);
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[-_,.;:()]/g, ' ')
    .replace(/\b(\d+\s*(g|gm|gms|kg|ml|l|pc|pcs|roll|rolls|packet))\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parsePanditList(rawText: string): ParsedLineResult[] {
  const lines = rawText
    .split(/\r?\n|,/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const results: ParsedLineResult[] = [];
  const seenItemIds = new Set<string>();

  for (const rawLine of lines) {
    const qty = extractQty(rawLine);
    const normalized = normalizeText(rawLine);

    let matchedItem: SamagriItem | null = null;
    let confidence: ParsedLineResult['confidence'] = 'unmatched';

    // Pass 1: exact name or exact alias substring match (longest alias wins)
    let bestAliasLen = 0;
    for (const item of SAMAGRI_CATALOG) {
      const nameLower = item.name.toLowerCase();
      if (normalized === nameLower || nameLower.includes(normalized)) {
        matchedItem = item;
        confidence = 'exact';
        break;
      }
      for (const alias of item.aliases) {
        if (normalized.includes(alias) && alias.length > bestAliasLen) {
          bestAliasLen = alias.length;
          matchedItem = item;
          confidence = 'alias';
        }
      }
    }

    if (matchedItem && seenItemIds.has(matchedItem.id)) {
      continue;
    }
    if (matchedItem) {
      seenItemIds.add(matchedItem.id);
    }

    results.push({
      rawLine,
      matchedItem,
      parsedQty: qty,
      confidence,
    });
  }

  return results;
}
