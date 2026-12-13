import type { WorkItem } from '@/content/types';

/** Referenserna i rangordning: störst omsättning först, case utan omsättning (koncept) sist. */
export function rankByRevenue(items: WorkItem[]): WorkItem[] {
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => (b.item.revenue?.tkr ?? -1) - (a.item.revenue?.tkr ?? -1) || a.i - b.i)
    .map(({ item }) => item);
}
