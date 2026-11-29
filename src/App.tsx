import { useCallback, useEffect, useState } from 'react';
import {
  NEARBY_PANDITS,
  POOJA_RITUALS,
  SAMAGRI_CATALOG,
  SAMPLE_PANDIT_LISTS,
} from '../shared/catalog';
import {
  B2BBulkRecord,
  BundleTier,
  CartItemSelection,
  Language,
  OrderRecord,
  PoojaRitual,
  RegionVariant,
  SamagriItem,
  StartupOpsSummary,
  WarehouseHub,
} from '../shared/types';
import {
  adjustStockInSupabase,
  advanceB2BStatusInSupabase,
  advanceOrderInSupabase,
  fetchOpsSummaryFromSupabase,
  toggleWarehouseInSupabase,
} from './lib/supabaseDb';
import { FounderPage } from './pages/FounderPage';
import { UserPage } from './pages/UserPage';

const TIER_RANK: Record<BundleTier, number> = {
  essential: 1,
  sampoorna: 2,
  yajman: 3,
};

function buildSelectionsForRitual(
  ritual: PoojaRitual,
  items: SamagriItem[],
  tier: BundleTier,
  region: RegionVariant
): Record<string, CartItemSelection> {
  const map = new Map(items.map((i) => [i.id, i]));
  const result: Record<string, CartItemSelection> = {};
  const maxRank = TIER_RANK[tier];

  for (const id of ritual.itemIds) {
    const item = map.get(id);
    if (!item) continue;
    const regionOk =
      !item.regions ||
      item.regions.length === 0 ||
      region === 'all' ||
      item.regions.includes('all') ||
      item.regions.includes(region);
    const tierOk = TIER_RANK[item.minTier] <= maxRank;

    result[id] = {
      itemId: id,
      enabled: regionOk && tierOk,
      qty: 1,
    };
  }
  return result;
}

function getInitialRoute(): 'user' | 'founder' {
  const p = window.location.pathname.toLowerCase();
  if (p === '/my' || p.startsWith('/my/') || p === '/admin' || p.startsWith('/admin/')) {
    return 'founder';
  }
  return 'user';
}

export default function App() {
  const [route, setRoute] = useState<'user' | 'founder'>(getInitialRoute);
  const [lang, setLang] = useState<Language>('en');

  const [rituals] = useState<PoojaRitual[]>(POOJA_RITUALS);
  const [items] = useState<SamagriItem[]>(SAMAGRI_CATALOG);
  const [sampleLists] = useState(SAMPLE_PANDIT_LISTS);

  const [activeRitualId, setActiveRitualId] = useState<string>(POOJA_RITUALS[0].id);
  const [region, setRegion] = useState<RegionVariant>('all');
  const [bundleTier, setBundleTier] = useState<BundleTier>('sampoorna');
  const [selections, setSelections] = useState<Record<string, CartItemSelection>>(() =>
    buildSelectionsForRitual(POOJA_RITUALS[0], SAMAGRI_CATALOG, 'sampoorna', 'all')
  );

  const [opsSummary, setOpsSummary] = useState<StartupOpsSummary | null>(null);
  const [myOrderIds, setMyOrderIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('anushthan_my_order_ids');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onPopState = () => setRoute(getInitialRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function navigateTo(next: 'user' | 'founder') {
    const targetPath = next === 'founder' ? '/my' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const refreshFromSupabase = useCallback(async () => {
    try {
      const data = await fetchOpsSummaryFromSupabase();
      setOpsSummary(data);
    } catch {
      // Keep UI responsive
    }
  }, []);

  useEffect(() => {
    void refreshFromSupabase();
  }, [refreshFromSupabase]);

  const activeRitual = rituals.find((r) => r.id === activeRitualId) ?? rituals[0];

  function handleSelectRitual(ritualId: string) {
    const nextRitual = rituals.find((r) => r.id === ritualId) ?? rituals[0];
    const defaultRegion = nextRitual.supportsRegions[0] ?? 'all';
    setActiveRitualId(nextRitual.id);
    setRegion(defaultRegion);
    setBundleTier('sampoorna');
    setSelections(buildSelectionsForRitual(nextRitual, items, 'sampoorna', defaultRegion));
  }

  function handleRegionChange(nextRegion: RegionVariant) {
    setRegion(nextRegion);
    setSelections(buildSelectionsForRitual(activeRitual, items, bundleTier, nextRegion));
  }

  function handleBundleTierChange(nextTier: BundleTier) {
    setBundleTier(nextTier);
    setSelections(buildSelectionsForRitual(activeRitual, items, nextTier, region));
  }

  function handleToggleItem(itemId: string) {
    setSelections((prev) => {
      const current = prev[itemId] ?? { itemId, enabled: false, qty: 1 };
      return {
        ...prev,
        [itemId]: { ...current, enabled: !current.enabled },
      };
    });
  }

  function handleQtyChange(itemId: string, delta: number) {
    setSelections((prev) => {
      const current = prev[itemId] ?? { itemId, enabled: true, qty: 1 };
      const nextQty = Math.min(10, Math.max(1, current.qty + delta));
      return {
        ...prev,
        [itemId]: { ...current, qty: nextQty },
      };
    });
  }

  function handleToggleAll(enabled: boolean) {
    setSelections((prev) => {
      const next = { ...prev };
      for (const id of activeRitual.itemIds) {
        next[id] = { itemId: id, enabled, qty: next[id]?.qty ?? 1 };
      }
      return next;
    });
  }

  async function handleAdvanceStage(orderId: string, currentStage: OrderRecord['statusStage']) {
    await advanceOrderInSupabase(orderId, currentStage);
    await refreshFromSupabase();
  }

  async function handleAdjustStock(itemId: string, nextQty: number) {
    setOpsSummary((prev) =>
      prev
        ? {
            ...prev,
            stock: prev.stock.map((s) => (s.itemId === itemId ? { ...s, qtyOnHand: nextQty } : s)),
          }
        : prev
    );
    await adjustStockInSupabase(itemId, nextQty);
    await refreshFromSupabase();
  }

  async function handleToggleWarehouse(warehouseId: string, currentStatus: WarehouseHub['status']) {
    await toggleWarehouseInSupabase(warehouseId, currentStatus);
    await refreshFromSupabase();
  }

  async function handleAdvanceB2B(id: string, currentStatus: B2BBulkRecord['status']) {
    await advanceB2BStatusInSupabase(id, currentStatus);
    await refreshFromSupabase();
  }

  if (route === 'founder') {
    return (
      <FounderPage
        lang={lang}
        onLangChange={setLang}
        summary={opsSummary}
        onAdvanceStage={handleAdvanceStage}
        onAdjustStock={handleAdjustStock}
        onToggleWarehouse={handleToggleWarehouse}
        onAdvanceB2B={handleAdvanceB2B}
        onRefresh={refreshFromSupabase}
        onGoToStore={() => navigateTo('user')}
      />
    );
  }

  return (
    <UserPage
      lang={lang}
      onLangChange={setLang}
      rituals={rituals}
      items={items}
      sampleLists={sampleLists}
      orders={(opsSummary?.orders ?? []).filter((o) => myOrderIds.includes(o.id))}
      pandits={opsSummary?.pandits ?? NEARBY_PANDITS}
      panditBookings={opsSummary?.panditBookings ?? []}
      activeRitualId={activeRitualId}
      region={region}
      bundleTier={bundleTier}
      selections={selections}
      onSelectRitual={handleSelectRitual}
      onRegionChange={handleRegionChange}
      onTierChange={handleBundleTierChange}
      onToggleItem={handleToggleItem}
      onQtyChange={handleQtyChange}
      onToggleAll={handleToggleAll}
      onOrderCreated={(newOrder) => {
        setMyOrderIds((prev) => {
          const next = [newOrder.id, ...prev.filter((id) => id !== newOrder.id)];
          try {
            localStorage.setItem('anushthan_my_order_ids', JSON.stringify(next));
          } catch {
            // ignore storage errors
          }
          return next;
        });
        setOpsSummary((prev) =>
          prev ? { ...prev, orders: [newOrder, ...prev.orders] } : prev
        );
        void refreshFromSupabase();
      }}
      onPanditBooked={() => {
        void refreshFromSupabase();
      }}
    />
  );
}
