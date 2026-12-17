# Project memory

## Product intent & audience

- Single-page event landing (Vite + React) for a ski mountaineering competition weekend: **III Open Sprint "Tu Provincia Huesca La Magia" (Sat Jan 9, 2027)** and **XXVI Cronoescalada Memorial del Recuerdo (Sun Jan 10, 2027)** at **Aramón Cerler (Benasque, Huesca)**.
- Organized by **Club Montañeros Aragón Barbastro**; sanctioning bodies: **FEDME**, **FAM** (Campeonato de Aragón de Ascenso), Copa de Aragón.
- Audiences: competitive athletes (federated + Open/national/international — France, Denmark, etc.), youth categories (U14–U20), club staff, spectators/companions, and press.
- Page sections with anchor nav: hero, race cards, registration, `#horarios`, `#acompanantes`, `#prensa`, `#faq`, `#contacto`.

## Brand personality & voice

- Official, institutional sports tone; Spanish-first but fully multilingual (ES · EU · GL · CA · EN via instant language switcher in header and footer).
- Official names of races, venues, and entities (FEDME, FAM, Aramón Cerler, "El Molino", Remáscaro, Palacio de los Condes de la Ribagorza) are never translated.
- Transparency emphasized: pending schedule items labeled explicitly as "pendiente de cierre" in an amber warning banner.

## Visual design & UX direction

- Dynamic, athletic look: dark editorial aesthetic with action photography. Hero uses a backlit ski-touring ascent photo with dark overlay; race card headers use mountain-ski photos with dark veil; schedule columns have photo headers with large day labels.
- Palette: off-white background, near-black footer/hero (`#121212`), black + red primary accents. Club colors: **green `#16A34A`** (federated/campeonato labels, Sunday accents) and **fuchsia `#D946EF`** (Open race labels; Sat red vs Sun green contrast). Subtle tricolor strip closes the Hero.
- Pattern: eyebrow label + H2 + subheading per section; light-gray note boxes; amber banner for pending notices; white cards with color-coded modality borders.
- Components: sticky header with anchors, FAQ accordion, two-column photo-headed schedule with bib-number (dorsal) styled milestones, registration cards with icons, info cards for spectators, two-column contact layout, institutional footer.
- Registration CTAs open a **confirmation modal** before redirecting to `https://fedme.es` (new tab).

## Decisions, constraints & rationale

- **Form submission backend (current):** Press accreditation (`#prensa`) and contact (`#contacto`) forms POST JSON to an **n8n webhook** (`https://queen-supplied-upon-say.trycloudflare.com/webhook/skimo_cerler`). Payload includes `origen` ("prensa" | "contacto"), active language field, and all user-filled fields. Client-side validation, visual success message, and error message on webhook failure retained across all 5 languages.
- Webhook URL is a temporary trycloudflare tunnel — must be updated to the production n8n domain before launch.
- Submissions no longer stored in the built-in database; possible future addition: dual-save (webhook + DB/Supabase) if requested.
- Former press form fields: name, outlet, scope (especializada/autonómico/nacional/foto-vídeo freelance), email, phone, coverage days (Sat/Sun). Contact form: name, email, inquiry type (Deportista/Club/Prensa/Público), message.
- i18n via translation dictionary + language context covering all page copy; proper nouns untranslated. Texts, links, forms, and FEDME modal flow intentionally untouched in the visual overhaul.
- Stack discipline per `.bolt/prompt`: Tailwind, lucide-react icons, `@/` alias; no extra UI/icon packages. Club colors defined in Tailwind config.
- Schedule details remain "pendiente de cierre"; confirmed venues: Aramón Cerler stadium, Palacio de los Condes de la Ribagorza, Base Cerler 1.500 "El Molino", Remáscaro.

## Open questions & assumptions

- Exact race-day timings and some venue points still pending — content updates needed closer to Jan 9, 2027.
- Registration happens off-site on FEDME's portal; no in-page payment/registration flow.
- Forms rely solely on the n8n webhook (no email sending, no DB persistence); accreditations presumably confirmed manually via the n8n workflow.
- Assume full translation parity (ES · EU · GL · CA · EN) is maintained as content changes.