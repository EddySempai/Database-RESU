# 🦸 Operativos y Meta de Tier List (PvP & PvE — v1.12.0)

## 1. Lista de los 34 Operativos (`src/data/operativos.json`)
| ID (`id`) | Nombre Completo | Ruta de Ficha |
| :--- | :--- | :--- |
| `leon` | Leon S. Kennedy | `/heroes/leon` |
| `claire` | Claire Redfield | `/heroes/claire` |
| `jill` | Jill Valentine | `/heroes/jill` |
| `carlos` | Carlos Oliveira | `/heroes/carlos` |
| `ada` | Ada Wong | `/heroes/ada` |
| `mikhail` | Mikhail Victor | `/heroes/mikhail` |
| `marvin` | Marvin Branagh | `/heroes/marvin` |
| `becca` | Becca Woolett | `/heroes/becca` |
| `tyrone` | Tyrone Henry | `/heroes/tyrone` |
| `murphy` | Murphy Seeker | `/heroes/murphy` |
| `alyssa` | Alyssa Ashcroft | `/heroes/alyssa` |
| `katherine` | Katherine Warren | `/heroes/katherine` |
| `mark` | Mark Wilkins | `/heroes/mark` |
| `barry` | Barry Burton | `/heroes/barry` |
| `tyrell` | Tyrell Patrick | `/heroes/tyrell` |
| `robert` | Robert Kendo | `/heroes/robert` |
| `brad` | Brad Vickers | `/heroes/brad` |
| `chris` | Chris Redfield (S.T.A.R.S.) | `/heroes/chris` |
| `rebecca` | Rebecca Chambers | `/heroes/rebecca` |
| `billy` | Billy Coen | `/heroes/billy` |
| `ashley` | Ashley Graham | `/heroes/ashley` |
| `luis` | Luis Serra Navarro | `/heroes/luis` |
| `jack` | Jack Krauser | `/heroes/jack` |
| `jake` | Jake Muller | `/heroes/jake` |
| `sherry` | Sherry Birkin | `/heroes/sherry` |
| `piers` | Piers Nivans | `/heroes/piers` |
| `cazador` | Cazador (Rathalos) | `/heroes/cazador` |
| `cazadora` | Cazadora (Rathalos) | `/heroes/cazadora` |
| `bsaa-chris` | BSAA Chris Redfield | `/heroes/bsaa-chris` |
| `sheva` | Sheva Alomar | `/heroes/sheva` |
| `excella` | Excella Gionne | `/heroes/excella` |
| `albert-wesker` | Albert Wesker (Gen 6) | `/heroes/albert-wesker` |
| `agente-leon` | Agente Leon S. Kennedy (Gen 6) | `/heroes/agente-leon` |
| `ada-re4` | Ada Wong (RE4) (Gen 6) | `/heroes/ada-re4` |

---

## 2. Resumen del Meta (`src/data/tierlistData.ts` & `src/pages/TierList.tsx` — v1.12.0)
- **PvP Early Game:** Tier S liderado tentativamente por `albert-wesker`, `agente-leon`, `ada-re4`, junto a `sheva`, `barry`, `mark`, `bsaa-chris`.
- **PvP Mid Game:** Tier SS: `albert-wesker`, `agente-leon`, `ada-re4`, `leon`, `jake`, `piers`, `excella`. Tier S: **`bsaa-chris`**, **`sheva`**, `jack`, `chris`, `ashley`, `sherry`, `jill`, `mark`.
- **PvP Late Game:** Tier SS: `albert-wesker`, `agente-leon`, `ada-re4`, `jack`, `leon`, `ashley`, `excella`, `chris`. Tier S: **`bsaa-chris`**, **`sheva`**, `luis`, `becca`, `rebecca`, `jill`, `mikhail`.
- **PvE Mid Game:** Tier SS: `albert-wesker`, `agente-leon`, `ada-re4`, `carlos`, `piers`, `luis`, `ashley`, `rebecca`. Tier S: **`bsaa-chris`**, **`sheva`**, `excella`, `jill`, `chris`.
- **PvE Late Game:** Tier SS: `albert-wesker`, `agente-leon`, `ada-re4`, `carlos`, `piers`, `leon`, `ashley`, `rebecca`, `luis`, `excella`. Tier S: **`bsaa-chris`**, **`sheva`**, `jill`, `ada`, `sherry`.
- **Formaciones Meta 5v5 (`TierList.tsx`):**
  - **META #1 (*Trinidad Gen 6 — Sinergia Letal*, `99.2/100`):** Vanguardia (`albert-wesker`, `leon`) + Retaguardia (`agente-leon`, `ada-re4`, `excella`).
  - **META #2 (*Escuadrón BSAA & Control Táctico*, `96.8/100`):** Vanguardia (`jack`, `sheva`) + Retaguardia (`bsaa-chris`, `piers`, `ashley`).

---

## 3. Ficha Técnica Generación 6 (Valores Nv.1–Nv.5, Fondos, Voces & VIP)
- **`albert-wesker` (106301 / Defensor):**
  - Fondo: `Character_bg_15.webp` (mapeado en `OperativoDetalle.tsx`).
  - Valores verificados en ES/EN/JA: *Golpe potente* (`100%–304%` ignorando defensa), *Impacto Crítico* (`450%–810%`, `-6%–30%` DEF), *Evasión predictiva* (`5%–25%` HP máx CD 12s), *Mirada fría y objetiva* (`-5%–25%` daño / `4%–20%` cura), *Control absoluto* (`5%–25%` prob / `4%–20%`), *Anulación de puntos débiles* (`-5%–25%` penetración), *Doble toque* (`4%–20%`), *Comando estratégico defensivo* (`5%–25%`).
  - **Habilidad VIP Oficial (`253003` — `Gran Maestro`):** Añadida con icono `Icon_Vip_Skill_00.webp` (`+3%–18%` Penetración y Salud pasiva global aunque no se despliegue).
- **`agente-leon` (106302 / Atacante):**
  - Fondo: `Character_bg_14.webp` | Voces: `/audio/voices/agente-leon_{en,ja}.wav`.
  - Valores verificados: *Mira con biosensor* (`510%–900%`, quita escudos), *Patada de contraataque* (`300%–720%`), *Lazo Inquebrantable* (escudo `20%–40%` a Ada RE4), *Enseñanzas del instructor* (`-1s–5s` CD cada 7s), *Técnicas de Combate* (`+1%–5%` acumulable), *Condor Uno* (`+6%–30%`), *Disparo del agente* (`+4%–20%` ATK / `+4%–20%` Pen.), *Apoyo de información de Hunnigan* (`+5%–25%` DEF Rally).
- **`ada-re4` (106303 / Ranger):**
  - Fondo: `Character_bg_14.webp` | Voces: `/audio/voices/ada-re4_{en,ja}.wav`.
  - Valores verificados: *Pistola con gancho* (`30%–60% ×10` en aire invulnerable), *I.R.I.S.* (`5%–25%`), *Lazos inquebrantables* (escudo `20%–40%` a Agente Leon), *Decoración de Ada Wong* (`-5%–25%` ATK / `5%–25%` stun), *Carga extra* (`4%–20%` / `6%–30%`), *Apoyo al cliente* (`+4%–20%` daño Ranger / `-2%–10%` DEF Defensor), *Pasos sigilosos* (`4%–20%` esquiva Ranger), *Eso es lo que me gusta de ti.* (`+5%–25%` HP Guarnición).

---

## 4. Localización e Internacionalización (`i18n` Trilingüe: ES, EN, JA)
- **Archivos Fuente:** `src/data/operativos.json` (ES), `src/locales/en/operativos.json` (EN), `src/locales/ja/operativos.json` (JA) y `src/locales/{es,en,ja}/translation.json` (actualizados a `34 operativos` y `v1.12.0`).
- **Hook `useOperativos` (`src/hooks/useOperativos.ts`):** Combina dinámicamente nombres, tipos de tropa, estadísticas de campo y habilidades sin perder metadatos (`isArmaEspecial`, `isVipSkill`).
- **Calculadora de Equipamiento (`src/components/EquipamientoView.tsx`):** Soporte completo +1 a +20 (`Item_Custom_Box_Equipment_02.webp`). *(Expansión Nv. 101–200 Mítico diferida a Fase 2).*
- **Estado Visual Gen 6 & Clases:**
  - *Resuelto (`src/utils/unitIcons.ts`):* Corregido el mapeo de iconos en `Operativos.tsx`, `OperativoDetalle.tsx`, `TierList.tsx`, `Comparador.tsx` y `LuminioTree.tsx` para usar `UI_Hero_Rifle.webp` (3 balas) en `Atacante` y `UI_Hero_Heavy.webp` (mira 🎯) en `Ranger`.
  - *Pendiente (`P2-0`) — Imágenes verticales cuerpo completo Gen 6:* Reemplazar en `imageUrl` los iconos `128×128` (`Portrait_ALBERT_L01`, `Portrait_LEON_L02`, `Portrait_ADA_L02`) por ilustraciones completas ensambladas/capturadas (similar a `character-*-visual.webp`), ya que `cosas_v1_12/Sprite/Others/` solo contiene sus piezas Spine `2048×2048`.

---

## Actualización Fase 2 (v1.12.0 — Héroes Nv. 100 / 8★, Skins y Armas Nv. 200)
- **Topes Míticos en los 34 Operativos (`src/data/operativos.json`, `src/locales/{en,ja}/operativos.json`):** Cada ficha incluye `statsLv100` (con `troops: 14270`), `maxStars` (`8` para Legendarios, `6` para estándar) y `maxRank` (`40` / `30`).
- **Ficha de Operativo (`src/pages/OperativoDetalle.tsx`) y Comparador (`src/pages/Comparador.tsx`):**
  - Selector interactivo **Nv. 80 (6★) ⇄ Nv. 100 (8★)** con fila de **Tropas (`14,270`)** y calculadora de EXP hasta `Nv. 100`.
  - Ascenso hasta **8★** con coste de **`145` Archivos Míticos (`Item 7203`)** (`50:1 = 7,250` Universales, `29` semanas a `5/sem`) y escala automática de la **Pasiva Mítica** (`Icon_Vip_Skill_04.webp`, `5% → 100%`).
  - Toggle global de **Aspecto Nv. 100 (`+50% ATK Tropas / +1,050,000 BP`)** en `/comparador`.
- **Aspectos Oficiales (`src/components/HeroSkinView.tsx`, `src/data/heroSkins.ts`):** Integradas tarjetas interactivas `1→100` para `/heroes/claire`, `/heroes/ashley` y `/heroes/ada` (`+5% → +50%` ATK Todas las Tropas, `49,690` Monedas `44001`, `950` Archivos).
- **Equipamiento Mítico (`src/components/EquipamientoView.tsx`, `src/utils/weaponCalculators.ts`):** Ampliado hasta **`Nv. 200`** con `150` Kits Míticos (`7304`), `35` armas legendarias de ruptura (`+10..+15`), bloqueo de sincronización `+0/+20` y los 5 hitos míticos (**`120 / 140 / 160 / 180 / 200`**).
