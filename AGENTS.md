# Anushthan — Agent Handoff & Context (`AGENTS.md`)

> Purpose: Complete chronological record of all user prompts, product rules, architecture decisions, database setup, and codebase map so any future agent can resume work immediately without losing context.

---

## 1. Chronological Prompt & Instruction History

### Prompt 1 — Core Product Idea & Strategy (`Anushthan_Prompt.txt`)
- **Core Idea**: Pooja Samagri startup where every item required for a specific pooja is curated in one place. Seasonal poojas/events are listed; the user taps a pooja, sees all items, and can toggle off items they already have at home.
- **Key Strategic Questions Solved**:
  1. **Fresh storage (Doobi, Dahi, Aam Patta)**: Solved via a 3-Tier Freshness Chain — Tier A (`dry_core`, 12–24 mo shelf), Tier B (`chilled_dairy`, 5 AM milk-run at 4°C), Tier C (`mandi_fresh`, 4 AM pre-booked harvest, zero waste).
  2. **Maximizing profit**: High-margin private label ("Anushthan Pure") + Nitya Weekly recurring subscription (`-10%`) + B2B bulk wholesale supply to quick-commerce apps (Blinkit, Zepto, Instamart).
  3. **Delivery & storage**: Modular dry pre-kits + batched hub/pod fulfillment (`Noida Sec-62 Hub`, `Indirapuram Pod`, `Kothrud Pod`, `Patna Mandi Node`).
  4. **Competing with Blinkit**: Hyper-regional authenticity (e.g., Harchat plough-free Pasai Chawal + Buffalo Curd, Chhath handwoven Soop + Sugarcane), 1-tap opt-out kits, Box-as-Vidhi packaging, and verified Pandit booking.

### Prompt 2 — UI/UX Overhaul ("No AI Slop")
- **Rules**:
  1. **No heavy texts** — keep labels crisp (1–4 words), no marketing paragraphs, no eyebrow helper subtitles.
  2. **Minimal and multilingual** — instant language switching across English (`EN`), Hindi (`हिं`), Marathi (`म`), Tamil (`த`).
  3. **Two separate webpages**:
     - `/` — **Users Storefront**
     - `/my` (also `/admin`) — **Founder / Startup Operations Hub**
- **User Page Rules**:
  - Light mode (`#FAF8F3` warm ivory canvas, pastel color-blocked cards).
  - Hawan Yagya & Mango Leaves (`Aam Pallav`) custom SVG illustrations supporting engagement.
  - All Poojas listed in a `1×n` grid (`grid-cols-1`) with custom visual graphics + instant search.
  - On checkout, all items have their own custom illustration in a `2×n` grid (`grid-cols-2`), tap to select (colourful) and deselect (grayscale).
- **Founder (`/my`) Page Rules**:
  - Minimal startup dashboard: All Orders, Stock/Inventory, Existing Warehouses, Finance Dashboard, and startup essentials without text clutter.

### Prompt 3 — Core Features, Works & New Ideas
- **Core Features for User**:
  - List upload / writing (`Pandit AI` supporting `.txt`, `.csv`, `.md`, image/PDF upload + manual Hinglish/Hindi text).
  - Manual selection from inventory (tap-to-select `2×n` grid across all 36 SKUs).
  - Combos for **15 different festivals** listed.
- **Works Completed**:
  - Refactored checkout for **single standard delivery** (removed all Muhurat delivery slots).
  - Added **Google Maps integration** (`GoogleMapsPicker`) for location selection (GPS button, quick locality pins, live Google Maps embed).
  - Generated **complete step-by-step Vidhi Book PDF** (`jspdf`) inside the Vidhi section, with **3D page-turning animation**.
  - Removed supporting texts and eyebrows (e.g. `Color = Included • Gray = At Home`).
  - Fixed the `-` (minus) button so decrementing at `qty = 1` cleanly deselects the item back to grayscale (and decrements stock cleanly on `/my`).
  - Extended order confirmation display duration (stays open with Box-as-Vidhi Chowki preview until dismissed after initial confirmation beat).
  - Removed Quick Actions bar.
  - Replaced the single Hawan hero with a **`2×1` grid**: Tile 1 = **Hawan & Pooja Kit**, Tile 2 = **Book a Pandit** (nearby verified Pandits can be called or booked).
  - Integrated **Supabase Postgres** so all data stays and flows through the cloud database instead of the local JSON server.
- **New Ideas Implemented**:
  - **Packaging-as-Vidhi**: The unfolded delivery box acts as a printed Ashtadala Lotus Chowki mat with numbered zones (1. Kalash, 2. Diya & Ghee, 3. Mandi Fresh, 4. Bhog/Dairy, 5. QR Vidhi). Tracked in `/my` (`Vidhi-Box Packaging`).
  - **B2B Bulk Supply**: Wholesale bulk cartons listed and dispatched to **Blinkit**, **Zepto**, and **Instamart** inside `/my` (`Startup & B2B`).

### Prompt 4 & Prompt 6 — Supabase Database Migration
- Current Project ID: `wzurinxldonirzbpscqu` (migrated from initial `ygkcygkomltsexmumbum`)
- URL: `https://wzurinxldonirzbpscqu.supabase.co`
- Publishable Key (`VITE_SUPABASE_PUBLISHABLE_KEY`): stored in `.env` (client-safe).
- Secret Key (`SUPABASE_SECRET_KEY`): stored in `.env` ONLY (never expose in `src/` frontend!).
- `.env` is excluded in `.gitignore`.

### Prompt 5 — Chatbot KB, Support Bot UI & `AGENTS.md`
- Generated `anushthan_chatbot_kb.txt` as the embeddable plain-text knowledge base.
- Added `<SupportBot />` (`src/components/SupportBot.tsx`) in the light-mode UI using the KB, supporting all 4 languages and deep-linking to festivals, items, nearby Pandits, Pandit AI, and Vidhi Book PDF.
- Created this `AGENTS.md` for seamless agent handoff.

### Prompt 7 — GitHub + Cloudflare Pages Deployment & User/Founder Separation
- Deployed on Cloudflare Pages (`anushthan` → `https://anushthan-9x6.pages.dev`) auto-building from GitHub `Karttavya/Anushthan` (`main`, `npm run build` → `dist`).
- Configured custom domain `anushthan.shop` + `www.anushthan.shop` via Cloudflare DNS Zone (`diva.ns.cloudflare.com`, `lamar.ns.cloudflare.com`).
- Strictly separated `/` (Users only; removed `Founder Hub` button from `UserPage` and scoped `Orders` tab to `localStorage` `anushthan_my_order_ids`) from `/my` (Founder Command showing all DB orders).
- Removed all hardcoded/demo orders (`INITIAL_ORDERS`, `SEED_ORDERS`); every order is persisted directly to Supabase `anushthan_orders` and errors surface if persistence fails.

---

## 2. Codebase & Architecture Map

| File | Purpose |
| --- | --- |
| `shared/types.ts` | Core TS types (`PoojaRitual`, `SamagriItem`, `OrderRecord`, `StockRecord`, `WarehouseHub`, `PanditProfile`, `PanditBooking`, `B2BBulkRecord`, `StartupOpsSummary`). |
| `shared/catalog.ts` | Canonical 36 SKUs (`SAMAGRI_CATALOG`), 15 festival combos (`POOJA_RITUALS`), `NEARBY_PANDITS`, `B2B_BULK_SEED`, `SAMPLE_PANDIT_LISTS`. |
| `shared/parser.ts` | Hinglish/Hindi alias parser (`parsePanditList`) used client-side and server-side. |
| `supabase/schema.sql` | Postgres DDL + indexes + least-privilege `GRANT`s + RLS policies for all 7 tables (`anushthan_orders`, `anushthan_stock`, `anushthan_warehouses`, `anushthan_vendors`, `anushthan_pandits`, `anushthan_pandit_bookings`, `anushthan_b2b_bulk`). |
| `src/lib/supabaseDb.ts` | Direct Supabase client + auto-seeding + CRUD for orders, stock, warehouses, pandit bookings, and B2B bulk. |
| `src/lib/i18n.ts` | 4-language dictionary (`en`, `hi`, `mr`, `ta`) for UI chrome, 15 ritual titles, and 36 short item names. |
| `src/lib/vidhiPdf.ts` | `downloadVidhiBookPdf` using `jspdf` (A5 framed pages + Box-as-Vidhi Chowki guide + checklist + steps). |
| `src/lib/audio.ts` | Offline Web Audio synthesized temple ghanti chime (`playTempleBell`). |
| `src/components/Illustrations.tsx` | Custom SVG art: `MangoLeafToran`, `HawanYagyaHero`, `PanditBookingIllustration`, `PackagingVidhiDiagram`, `PoojaIllustration` (all 15 rituals), `SamagriIllustration` (all 36 items). |
| `src/components/GoogleMapsPicker.tsx` | GPS geolocation + quick pins + live Google Maps embed iframe. |
| `src/components/CheckoutView.tsx` | `2×n` colorful/grayscale tap-to-select grid, fixed `-` button, single free delivery, Google Maps picker, Nitya `-10%`, persistent confirmation with Chowki diagram. |
| `src/components/VidhiBook.tsx` | 3D CSS page-turn reader (`book-flip-next` / `book-flip-prev`) + PDF download + bell. |
| `src/components/SupportBot.tsx` | Embedded multilingual assistant widget backed by `anushthan_chatbot_kb.txt` knowledge. |
| `src/pages/UserPage.tsx` | `/` Storefront: `MangoLeafToran`, Search, `2×1` Hero (`Hawan & Pooja Kit` + `Book a Pandit`), `1×n` 15 Festival Combos, `Items` manual `2×n` selection, `Pandit AI` list upload/writing, `Vidhi`, `Orders`, floating bottom dock. |
| `src/pages/FounderPage.tsx` | `/my` Founder Command: Finance KPIs, 7D chart, Orders stage queue, Stock (`-1` / `+10`), Warehouses, Blinkit/Zepto B2B Bulk, Vidhi-Box Packaging engagement, Pandit Bookings, Vendors, Surge Calendar. |
| `src/App.tsx` | Path-based routing (`/` vs `/my` & `/admin`) + Supabase state orchestration. |
| `anushthan_chatbot_kb.txt` | Embeddable plain-text knowledge base for external or internal chatbot platforms. |

---

## 3. Rules for Future Agents
1. **Never add heavy marketing text or eyebrow subtitles** back into the UI. Keep labels 1–4 words.
2. **Never expose `SUPABASE_SECRET_KEY`** in `src/` client bundles. Client only uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. **Always update all 4 languages** (`en`, `hi`, `mr`, `ta`) in `src/lib/i18n.ts` and add bespoke SVG art in `src/components/Illustrations.tsx` whenever adding a ritual or samagri item.
4. **Database changes**: Always follow Supabase Postgres best practices (RLS enabled on every `public` table, explicit `TO anon, authenticated` policies, `numeric(10,2)` for currency, `timestamptz` for timestamps) and reflect changes in `supabase/schema.sql`.
5. **Dev & Verification Commands**:
   - Build & typecheck: `npm run build` (`vite build && tsc --noEmit`)
   - Run frontend (Supabase-direct): `npm run dev:client` (runs on `http://localhost:5173`)
   - Run full stack (if local Express fallback needed): `npm run dev`
