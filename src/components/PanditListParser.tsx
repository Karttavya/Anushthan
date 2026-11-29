import { AlertCircle, CheckCircle2, ShoppingBag, Sparkles, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { ParsedLineResult, SamagriItem } from '../../shared/types';

interface PanditListParserProps {
  sampleLists: Array<{ label: string; text: string }>;
  onAddParsedItemsToCheckout: (items: Array<{ item: SamagriItem; qty: number }>) => void;
}

export function PanditListParser({
  sampleLists,
  onAddParsedItemsToCheckout,
}: PanditListParserProps) {
  const [rawText, setRawText] = useState(sampleLists[0]?.text ?? '');
  const [results, setResults] = useState<ParsedLineResult[] | null>(null);
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleParse(inputText?: string) {
    const textToParse = inputText ?? rawText;
    if (!textToParse.trim()) {
      setError('Paste a WhatsApp or handwritten list from your Panditji first.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/parse-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToParse }),
      });
      if (!res.ok) {
        throw new Error('Could not parse list');
      }
      const data = (await res.json()) as { results: ParsedLineResult[] };
      setResults(data.results);
      const nextEnabled: Record<string, boolean> = {};
      for (const r of data.results) {
        if (r.matchedItem) {
          nextEnabled[r.matchedItem.id] = true;
        }
      }
      setEnabledMap(nextEnabled);
    } catch {
      setError('Failed to connect to Anushthan parser API.');
    } finally {
      setLoading(false);
    }
  }

  const matchedResults = (results ?? []).filter((r): r is ParsedLineResult & { matchedItem: SamagriItem } => r.matchedItem !== null);
  const unmatchedResults = (results ?? []).filter((r) => r.matchedItem === null);

  const selectedItems = matchedResults
    .filter((r) => enabledMap[r.matchedItem.id])
    .map((r) => ({ item: r.matchedItem, qty: r.parsedQty }));

  const totalPrice = selectedItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-[#E6D9C3] bg-white p-6 shadow-sm">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D9531E]/10 px-3 py-1 text-xs font-bold text-[#A82E15]">
            <Wand2 className="h-3.5 w-3.5" />
            <span>Custom Pandit List Engine</span>
          </div>
          <h1 className="font-display text-3xl text-[#1E1610] sm:text-4xl">
            Paste Panditji’s WhatsApp List. Get a 1-Tap Orderable Kit.
          </h1>
          <p className="text-sm text-[#5E4D3E]">
            Supports regional &amp; Hinglish terms like <code className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-xs">doobi 21</code>,{' '}
            <code className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-xs">pasai chawal</code>,{' '}
            <code className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-xs">bhains ka dahi</code>,{' '}
            <code className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-xs">sawa kilo jau</code>, and{' '}
            <code className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-xs">lal kapda</code>.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap gap-1.5">
              {sampleLists.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setRawText(sample.text);
                    void handleParse(sample.text);
                  }}
                  className="rounded-full border border-[#DFD0B8] bg-[#FBF7F0] px-3 py-1 text-xs font-semibold text-[#5A493A] hover:bg-[#F3EAD9] cursor-pointer"
                >
                  Try: {sample.label}
                </button>
              ))}
            </div>

            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              rows={11}
              placeholder="Paste items line by line or comma separated..."
              className="w-full rounded-2xl border border-[#DFD0B8] bg-[#FBF7F0] p-4 text-sm text-[#1E1610] focus:border-[#D9531E] focus:outline-none"
            />

            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

            <button
              type="button"
              onClick={() => void handleParse()}
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1610] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D9531E] disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{loading ? 'Mapping Regional SKUs...' : 'Convert List to Samagri Kit'}</span>
            </button>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {results === null ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8C7AE] bg-[#FBF7F0] p-8 text-center">
                <Wand2 className="mb-3 h-8 w-8 text-[#C9973A]" />
                <p className="text-sm font-bold text-[#1E1610]">Ready to decode your Panditji’s list</p>
                <p className="mt-1 max-w-sm text-xs text-[#6E5B49]">
                  Click “Convert List to Samagri Kit” or tap a sample preset on the left to watch regional aliases map to fresh &amp; dry SKUs.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F3EAD9]/70 px-4 py-3">
                  <span className="text-xs font-bold text-[#1E1610]">
                    Matched {matchedResults.length} of {results.length} lines automatically
                  </span>
                  <span className="text-xs font-semibold text-emerald-700">
                    Toggle off any item you already have
                  </span>
                </div>

                <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
                  {matchedResults.map((entry) => {
                    const isOn = Boolean(enabledMap[entry.matchedItem.id]);
                    return (
                      <div
                        key={entry.matchedItem.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                          isOn ? 'border-[#E6D9C3] bg-white' : 'border-[#ECE2D0] bg-[#F8F3EA] opacity-65'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setEnabledMap((prev) => ({
                                ...prev,
                                [entry.matchedItem.id]: !prev[entry.matchedItem.id],
                              }))
                            }
                            className={`mt-0.5 inline-flex h-5 w-10 shrink-0 items-center rounded-full transition cursor-pointer ${
                              isOn ? 'bg-[#D9531E]' : 'bg-[#CFC2AE]'
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                                isOn ? 'translate-x-5' : 'translate-x-1'
                              }`}
                            />
                          </button>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-sm font-bold text-[#1E1610]">{entry.matchedItem.name}</span>
                              <span className="rounded bg-[#F3EAD9] px-1.5 py-0.5 text-[10px] font-semibold text-[#705D4B]">
                                from “{entry.rawLine}”
                              </span>
                            </div>
                            <p className="text-[11px] text-[#6E5B49]">
                              Qty: {entry.parsedQty} × {entry.matchedItem.unit} • {entry.matchedItem.storageProtocol}
                            </p>
                          </div>
                        </div>

                        <span className="text-sm font-extrabold text-[#1E1610]">
                          ₹{entry.matchedItem.price * entry.parsedQty}
                        </span>
                      </div>
                    );
                  })}

                  {unmatchedResults.map((entry, idx) => (
                    <div
                      key={`${entry.rawLine}-${idx}`}
                      className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-900"
                    >
                      <span className="inline-flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <span>
                          Unrecognized item: <strong>{entry.rawLine}</strong> (flagged for concierge sourcing)
                        </span>
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={selectedItems.length === 0}
                  onClick={() => onAddParsedItemsToCheckout(selectedItems)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9531E] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#B84112] disabled:opacity-45 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Order {selectedItems.length} Parsed Items • ₹{totalPrice}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
