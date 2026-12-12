# Sistemas Míticos y Calculadoras Fase 2 (Parche v1.12.0)

Documento técnico de referencia para todos los módulos introducidos en **Fase 2** tras cruzar el cliente `v1.12.0` (`D:\Proyecto de juego\cosas_v1_12`) con `RESU_Reference_Sheet.xlsx`.

---

## 1. Héroes Nv. 80→100, Estrellas 6★→8★ y Pasiva Mítica
- **Archivos fuente:** `src/utils/calculators.ts`, `src/data/operativos.json`, `src/locales/{en,ja}/operativos.json`, `src/pages/OperativoDetalle.tsx`, `src/pages/Comparador.tsx`.
- **EXP (`HERO_MAX_LEVEL = 100`):**
  - `1 ➔ 80`: **`23,842,540`** EXP
  - `80 ➔ 100`: **`83,340,000`** EXP
  - `1 ➔ 100` acumulada: **`107,182,540`** EXP
- **Topes por rareza:** Legendarios `maxStars = 8` / `maxRank = 40`; resto de operativos `maxStars = 6` / `maxRank = 30`. `statsLv100` incluye `troops: 14270`.
- **Ascenso Mítico (`6★ ➔ 8★`):**
  - Requiere **`2,100`** archivos de personaje + **`145` Archivos Míticos (`Item 7203`)** (calculado vía `calculateRequiredMythicFiles`).
  - Ratio semanal de canje: **`50:1`** (`7,250` Archivos Universales equivalentes) con tope de **`5/semana`** (`29` semanas).
- **Pasiva Mítica (`Icon_Vip_Skill_04.webp`):** Escala automáticamente sin libros según `MYTHIC_PASSIVE_PCT_BY_LEVEL = [5, 7, 11, 15, 20, 28, 38, 53, 70, 100]`.

---

## 2. Aspectos Oficiales de Héroe (`HeroSkin` Lv. 1–100)
- **Archivos fuente:** `src/data/heroSkins.ts`, `src/components/HeroSkinView.tsx`.
- **Disponibles en ficha (`/heroes/:id`):** `claire`, `ashley`, `ada` (`public/portraits/HeroSkin_{CLAIRE,ASHLEY,ADA}_L01.webp`).
- **Curva Lv. 1 → 100:** **`49,690` Monedas de Aspecto (`Item 44001`)** + **`950` Archivos de Héroe**, otorgando de **`+5%` a `+50%` ATK Todas las Tropas** y **`105,000 → 1,050,000` BP** (`Comparador.tsx` incluye toggle de simulación global).

---

## 3. Equipamiento Mítico (`Nv. 101–200` y Kits `7304`)
- **Archivos fuente:** `src/utils/weaponCalculators.ts`, `src/components/EquipamientoView.tsx`.
- **EXP (`WEAPON_MAX_LEVEL = 200`):** `100 ➔ 200` consume **`1,495,154`** EXP (`0 ➔ 200 = 1,568,474` EXP).
- **Rupturas Míticas por arma:** **`150` Kits Míticos (`Item 7304`)** + **`35` piezas Legendarias** de sacrificio (requiere sincronización de mejora **`+10..+15`** según etapa).
- **Hitos de buff (`getMythicEquipMilestones`):** Desbloqueos en niveles **`120 / 140 / 160 / 180 / 200`** específicos para `pistola`, `cuchillo`, `armaPrincipal` y `revolver`.

---

## 4. Villanos, Investigaciones Base, Edificios `Rare Earth`, Conversores y Checklist
- **Villanos y Despertar (`src/data/villainsData.ts`, `src/components/VillainsCalculator.tsx`, `/herramientas?tab=villains`):** Calculadoras Lv. 1–70 (`Krauser`), 1–80 (`Excella`) y 1–100 (`Wesker`) con Betterments (`7501`), Drugs I/II/III (`7502/7503/7504`) y simulador de Despertar (`7505` Normal / `7506` Avanzado).
- **Árboles Base (`src/data/researchTreesData.ts`, `src/components/ResearchTreesModal.tsx`) y CP Luminio (`src/data/luminioCpData.ts`, `src/components/LuminioTree.tsx`):** `723` niveles entre `WAR`, `DEVELOPMENT` y `ECONOMY`, más cálculo exacto de CP en árbol Luminio (`14,431,500` hasta T11; `18,004,000` rama máxima; `54,012,000` total ×3).
- **Mansión `.1–.5` y 25 Edificios (`src/data/baseBuildingsData.ts`, `src/components/MansionCalculator.tsx`):** `518` filas `Nv. 1–30`, desglose visual de sub-etapas `.1–.5` y hitos de **Rare Earth** (`Mansión 20/30` y `Helipuerto 15/25/30`).
- **Conversores (`src/data/exchangeRulesP2.ts`, `src/pages/Conversores.tsx`):** Pestaña `jewels_files` (Joyas **`2:1` / `40:1`** y Archivos Míticos **`50:1`**) + presets **`×1 / ×3 / ×6`** en `Treasures.tsx` y **`×18`** en `Jewels.tsx`.
- **Llaveros Economía (`src/data/llaverosSubstats.json`, `src/pages/Llaveros.tsx`):** **`110` sub-estadísticas (`550` filas)** tras añadir 14 efectos de `economy` (`2009700..2011000`, `0.74%` chance, render entero o `%`).
- **Cumbre de Ases (`src/data/allianceBondData.ts`, `src/components/AllianceBondChecklist.tsx`, `src/pages/GuiaDetalle.tsx`):** **`146` misiones `Alliance Bond`** interactivas ordenadas por puntaje con filtro por tier y guardado en `localStorage`.
