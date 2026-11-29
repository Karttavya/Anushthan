import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { NEARBY_PANDITS, POOJA_RITUALS, SAMAGRI_CATALOG } from '../../shared/catalog';
import { Language } from '../../shared/types';
import { RITUAL_NAMES, SHORT_ITEM_NAMES } from '../lib/i18n';

interface SupportBotProps {
  lang: Language;
  onJumpToTab: (tab: 'poojas' | 'inventory' | 'pandits' | 'pandit_ai' | 'vidhi') => void;
  onSelectRitual: (ritualId: string) => void;
}

interface ChatMsg {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

const BOT_LABELS: Record<
  Language,
  {
    title: string;
    greeting: string;
    placeholder: string;
    chips: Array<{ label: string; query: string }>;
  }
> = {
  en: {
    title: 'Anushthan Sahayak',
    greeting: 'Namaste! Ask about 15 pooja kits, fresh doobi/dahi, Pandits, Vidhi PDF, or B2B bulk.',
    placeholder: 'Ask anything...',
    chips: [
      { label: '15 Poojas', query: '15 festivals' },
      { label: 'Book Pandit', query: 'book pandit' },
      { label: 'Vidhi PDF', query: 'vidhi pdf' },
      { label: 'Box Chowki', query: 'packaging vidhi' },
    ],
  },
  hi: {
    title: 'अनुष्ठान सहायक',
    greeting: 'नमस्ते! १५ पूजा किट, ताज़ी दूर्वा/दही, पंडित बुकिंग या विधि PDF के बारे में पूछें।',
    placeholder: 'यहाँ लिखें...',
    chips: [
      { label: '१५ पूजा', query: '15 festivals' },
      { label: 'पंडित बुकिंग', query: 'book pandit' },
      { label: 'विधि PDF', query: 'vidhi pdf' },
      { label: 'बॉक्स चौकी', query: 'packaging vidhi' },
    ],
  },
  mr: {
    title: 'अनुष्ठान सहाय्यक',
    greeting: 'नमस्कार! १५ पूजा किट, ताजी दूर्वा/दही, गुरुजी बुकिंग किंवा विधी PDF बद्दल विचारा.',
    placeholder: 'येथे लिहा...',
    chips: [
      { label: '१५ पूजा', query: '15 festivals' },
      { label: 'गुरुजी बुकिंग', query: 'book pandit' },
      { label: 'विधी PDF', query: 'vidhi pdf' },
      { label: 'बॉक्स चौरंग', query: 'packaging vidhi' },
    ],
  },
  ta: {
    title: 'அனுஷ்டான் உதவியாளர்',
    greeting: 'வணக்கம்! 15 பூஜை கிட்கள், புரோகிதர் முன்பதிவு, விதி PDF பற்றி கேளுங்கள்.',
    placeholder: 'கேட்கவும்...',
    chips: [
      { label: '15 பூஜை', query: '15 festivals' },
      { label: 'புரோகிதர்', query: 'book pandit' },
      { label: 'விதி PDF', query: 'vidhi pdf' },
      { label: 'பெட்டி விதி', query: 'packaging vidhi' },
    ],
  },
};

export function SupportBot({ lang, onJumpToTab, onSelectRitual }: SupportBotProps) {
  const copy = BOT_LABELS[lang];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 'welcome', sender: 'bot', text: copy.greeting },
  ]);

  function buildBotReply(queryRaw: string): ChatMsg {
    const q = queryRaw.toLowerCase().trim();
    const id = `bot-${Date.now()}`;

    // Check matching festival ritual first
    const matchedRitual = POOJA_RITUALS.find(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.id.includes(q) ||
        (RITUAL_NAMES[r.id]?.[lang] ?? '').toLowerCase().includes(q)
    );
    if (matchedRitual) {
      const title = RITUAL_NAMES[matchedRitual.id]?.[lang] ?? matchedRitual.name;
      return {
        id,
        sender: 'bot',
        text: `${title} (${matchedRitual.itemIds.length} items, ${matchedRitual.estimatedTimeMins} min). Tap below to customize & remove items you have at home.`,
        actionLabel: title,
        onAction: () => {
          onSelectRitual(matchedRitual.id);
          setOpen(false);
        },
      };
    }

    // Check matching samagri item
    const matchedItem = SAMAGRI_CATALOG.find(
      (it) =>
        it.name.toLowerCase().includes(q) ||
        it.aliases.some((a) => q.includes(a)) ||
        (SHORT_ITEM_NAMES[it.id]?.[lang] ?? '').toLowerCase().includes(q)
    );
    if (matchedItem) {
      return {
        id,
        sender: 'bot',
        text: `${SHORT_ITEM_NAMES[matchedItem.id]?.[lang] ?? matchedItem.name}: ₹${matchedItem.price} (${matchedItem.unit}). ${matchedItem.storageProtocol}.`,
        actionLabel: 'Open Items',
        onAction: () => {
          onJumpToTab('inventory');
          setOpen(false);
        },
      };
    }

    if (q.includes('pandit') || q.includes('guruji') || q.includes('पंडित') || q.includes('call')) {
      return {
        id,
        sender: 'bot',
        text: `${NEARBY_PANDITS.length} verified Pandits nearby from ${NEARBY_PANDITS[0].distanceKm} km (₹${NEARBY_PANDITS[1].dakshina}–₹${NEARBY_PANDITS[3].dakshina}). Call directly or book with Google Maps pin.`,
        actionLabel: 'Nearby Pandits',
        onAction: () => {
          onJumpToTab('pandits');
          setOpen(false);
        },
      };
    }

    if (q.includes('pdf') || q.includes('vidhi') || q.includes('book') || q.includes('विधि')) {
      return {
        id,
        sender: 'bot',
        text: 'Open our page-turning Vidhi Book to read mantras step-by-step and download the complete printable Vidhi PDF.',
        actionLabel: 'Open Vidhi Book',
        onAction: () => {
          onJumpToTab('vidhi');
          setOpen(false);
        },
      };
    }

    if (q.includes('pack') || q.includes('box') || q.includes('chowki') || q.includes('बॉक्स')) {
      return {
        id,
        sender: 'bot',
        text: 'Box-as-Vidhi: Our delivery box unfolds flat into a sacred Ashtadala Lotus Chowki with numbered zones for Kalash, Diya, Mandi Fresh & QR Vidhi.',
        actionLabel: 'See Chowki Diagram',
        onAction: () => {
          onJumpToTab('vidhi');
          setOpen(false);
        },
      };
    }

    if (q.includes('blinkit') || q.includes('bulk') || q.includes('b2b') || q.includes('zepto')) {
      return {
        id,
        sender: 'bot',
        text: 'Anushthan supplies wholesale Pooja & Hawan cartons to Blinkit, Zepto & Instamart. Manage bulk POs inside Founder Hub (/my).',
      };
    }

    if (q.includes('list') || q.includes('upload') || q.includes('ai')) {
      return {
        id,
        sender: 'bot',
        text: 'Upload a .txt/.csv/image list or type items in Hinglish inside Pandit AI to auto-build your kit.',
        actionLabel: 'Open Pandit AI',
        onAction: () => {
          onJumpToTab('pandit_ai');
          setOpen(false);
        },
      };
    }

    if (q.includes('15') || q.includes('festival') || q.includes('pooja') || q.includes('पूजा')) {
      return {
        id,
        sender: 'bot',
        text: 'All 15 festivals (Diwali, Chhath, Harchat, Ganesh, Navratri, Shivratri, Janmashtami, Karwa Chauth, Griha Pravesh & more) are listed with single free doorstep delivery.',
        actionLabel: 'Browse 15 Poojas',
        onAction: () => {
          onJumpToTab('poojas');
          setOpen(false);
        },
      };
    }

    return {
      id,
      sender: 'bot',
      text: 'I can help with 15 festival kits, manual item selection, Pandit AI list upload, nearby Pandit booking, Google Maps delivery, or Vidhi PDF!',
    };
  }

  function sendQuery(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const replyMsg = buildBotReply(trimmed);
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendQuery(input);
  }

  return (
    <>
      {/* Floating Support Bot Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Support Bot"
        className="fixed bottom-22 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#C6EBA4] bg-[#E8F8D8] px-3.5 py-2.5 text-xs font-extrabold text-[#1A1510] shadow-md transition hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#2E6F2B]" />
        <span>{copy.title.split(' ')[0]}</span>
      </button>

      {/* Minimal Support Chat Panel */}
      {open && (
        <div className="fixed bottom-36 right-4 z-50 w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-[26px] border border-[#E5DEC9] bg-[#FAF8F3] shadow-2xl">
          <div className="flex items-center justify-between bg-[#DDF7C8] px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#2E6F2B]" />
              <span className="text-xs font-extrabold text-[#1A1510]">{copy.title}</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-[#1A1510] hover:bg-white/60 cursor-pointer"
              aria-label="Close bot"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs font-semibold leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#1A1510] text-white'
                      : 'border border-[#E5DEC9] bg-white text-[#1A1510]'
                  }`}
                >
                  {m.text}
                </div>
                {m.actionLabel && m.onAction && (
                  <button
                    type="button"
                    onClick={m.onAction}
                    className="mt-1 rounded-full bg-[#FFE3D3] px-2.5 py-1 text-[10px] font-extrabold text-[#A82E15] hover:bg-[#FFD2BA] cursor-pointer"
                  >
                    {m.actionLabel} →
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Topic Chips */}
          <div className="flex flex-wrap gap-1 px-3 pb-2">
            {copy.chips.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => sendQuery(c.query)}
                className="rounded-full border border-[#E5DEC9] bg-white px-2.5 py-1 text-[10px] font-bold text-[#4C4338] hover:bg-[#E8F8D8] cursor-pointer"
              >
                {c.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 border-t border-[#E5DEC9] bg-white p-2.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              className="flex-1 rounded-full bg-[#FAF8F3] px-3 py-2 text-xs font-semibold text-[#1A1510] focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1510] text-white hover:bg-[#2E6F2B] cursor-pointer"
              aria-label="Send"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
