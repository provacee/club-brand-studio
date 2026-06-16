---
project: Club Brand Studio
owner: CE Europa
generated_by: ui-ux-pro-max
---

# Design System — Club Brand Studio

SaaS de disseny visual exclusiu per al Club Esportiu Europa. Dark sidebar (operativa), light body (creació). Glassmorphism subtil, no decoratiu.

## 1. Pattern

**SaaS de productivitat / eina de creació visual.** Referència de patró: editor (Canva/Figma-style) + dashboard de gestió. Dues zones de densitat diferent:
- Sidebar (nav, identitat de marca) → fosc, baixa densitat, alta jerarquia
- Àrea de treball (formularis, previsualitzacions, editor) → clar, alta densitat, focus en contingut

## 2. Color tokens (semàntics — ja implementats a globals.css)

| Token | Valor | Ús |
|---|---|---|
| `--brand` | `#003380` | Accions primàries, focus ring, actiu |
| `--brand-mid` | `#1a52a8` | Hover d'accions primàries |
| `--brand-dark` | `#001A40` | Sidebar bg, text sobre clar amb molt pes |
| `--brand-dim` | `rgba(0,51,128,.12)` | Fons de badges/estats actius |
| `--gold` | `#C8A84B` | Accent puntual (CTA secundari, ratlla de marca), MAI per text de cos |
| `--bg` / `--bg-body` / `--bg2` / `--bg3` | escala de blancs/grisos blavosos | Superfícies en capes (cards > body > inputs) |
| `--text` / `--text2` / `--text3` | `#080f22` / `#374369` / `#8898c4` | Jerarquia tipogràfica de 3 nivells |

**Regla de contrast (WCAG AA, CRÍTICA):**
- `--text` sobre `--bg`: 16.1:1 ✅
- `--text2` sobre `--bg`: 8.2:1 ✅
- `--text3` sobre `--bg`: 3.1:1 — només per a labels auxiliars/placeholder, MAI per text llegible de cos
- `--gold` (#C8A84B) sobre blanc: 1.8:1 — **NO usar com a color de text mai**, només com a fons amb text fosc a sobre, o com a accent decoratiu (ratlles, icones)
- Blanc sobre `--brand` (#003380): 8.6:1 ✅ — segur per botons primaris

## 3. Tipografia

- **Escapulada** (heading): només titulars i `h1`/`h2` de marca (Portada, noms de secció). Mai per cossos de text — és una font display, baixa llegibilitat en mida petita.
- **General Sans** (body): tot el text funcional — labels, paràgrafs, botons, navegació.
- Escala tipogràfica: `12 / 14 / 16 / 18 / 24 / 32 / 48` (px) — substituir mides ad-hoc per aquesta escala.
- Line-height: 1.5 per cos de text, 1.2 per titulars Escapulada.

## 4. Espaiat

Ritme de 4px: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64`. Eliminar valors arbitraris (`13px`, `22px`, etc.) dels components.

## 5. Elevació (ja a globals.css)

```
--shadow-xs  → cards en repòs
--shadow-sm  → cards en hover / dropdowns
```
Falta un nivell per a modals/overlays: afegir `--shadow-lg: 0 12px 48px rgba(0,0,0,.18)`.

## 6. Interacció — checklist aplicat

- [x] Hover effects via CSS (`:hover`), no event handlers en Server Components
- [ ] **Focus rings**: verificar que `.btn-primary`, `.input-base`, `.nav-item` tenen `:focus-visible` amb ring de 2-3px en `--brand` — actualment només hi ha `:hover`, falta `:focus-visible` explícit en diversos components
- [ ] **Touch targets**: botons d'icona (drag handle, eliminar diapositiva) han de tenir mínim 44×44px de zona clicable, encara que la icona visual sigui més petita
- [ ] **Reduced motion**: `transform: translateY(-1px) scale(1.005)` als hovers de card — embolicar en `@media (prefers-reduced-motion: no-preference)`
- [x] Drag and drop (@dnd-kit) amb `distance: 5` per evitar conflicte amb click

## 7. Anti-patterns detectats per evitar

| Issue | On revisar |
|---|---|
| Icones inconsistents | Confirmar que TOT ve de `lucide-react`, mida tokenitzada (16/18/20px) |
| Color daurat com a text | Auditar `PresentationEditor.tsx` i `SlidePreview.tsx` — el daurat només ha d'aparèixer com a accent gràfic a les diapositives, no com a color de text editorial de la UI |
| Pressed states que mouen layout | El `scale(1.005)` de `.card-interactive:hover` és acceptable (no canvia bounds), mantenir |
| Placeholder com a label | Verificar el formulari de login: "Correu electrònic" ha de ser `<label>` real, no només placeholder |

## 8. Properes accions concretes

1. Afegir `:focus-visible` global amb ring `--brand` a `globals.css`
2. Afegir `--shadow-lg` per a modals (AddSlideModal)
3. Embolicar transicions de hover amb `prefers-reduced-motion`
4. Garantir 44px de zona clicable en botons d'icona del `PresentationEditor`
5. Auditar mides tipogràfiques contra l'escala 12/14/16/18/24/32/48
