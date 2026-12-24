# 🎮 Contexto del Juego, Sistemas y Eventos (Resident Evil: Survival Unit)

## 1. Tipos de Unidades, Clases de Héroes y Mecánica de Rallies
En *Resident Evil: Survival Unit*, cada operativo comanda un tipo específico de tropa:
- **Defensor (Infantería / Escudo):** Vanguardia encargada de absorber el daño frontal. Icono: `UI_Hero_Infantry.webp`.
- **Atacante (Armamento Pesado):** Daño sostenido y de área desde la línea media/trasera. Icono: `UI_Hero_Heavy.webp`.
- **Ranger (Rifle / Francotirador):** Letalidad explosiva a objetivo único y control desde la retaguardia. Icono: `UI_Hero_Rifle.webp`.
- **Mecánica Oficial de Concentraciones (Rallies):** Cuando un líder arma una rally (ej. 5 min, máx. **15 participantes**), si se llena la capacidad total de tropas puede salir antes de que acabe el reloj, **PERO nunca parte hasta que lleguen físicamente a la base del líder TODAS las marchas que se unieron**. Por ello, los jugadores deben ubicarse cerca de los líderes de rally más poderosos para evitar retrasos.

---

## 2. Sistemas de Progresión y Optimización

### A. Llaveros del Maletín Attaché (`/llaveros` — Rebalanceo `v1.12.0`)
Accesorios tácticos divididos por rareza (*Común*, *Poco Común*, *Raro*, *Épico*, *Legendario*). Hasta 3 ranuras equipables:
- **Potenciador en Posesión (Estadística Principal):** Exclusivo de rarezas **Épica** y **Legendaria** (`KeyRingMainBuffSetSheet`). Aplica pasivamente desde el inventario sin necesidad de equiparlo.
  - *Regla Oficial de Duplicados (`UI_LORD_KEY_RING_BUFF_LIST_POPUP_DESC`):* De los potenciadores en posesión con el mismo nombre, solo se aplica **1 con el valor más alto**.
- **Fórmula de Porcentajes Mín–Máx (`v1.12.0`):** Cada estadística suma dos tablas de `BuffLevelKindSheet`:
  1. `CreationBuffkind`: **5 candidatos iniciales** al obtener el llavero, cada uno con **20% de probabilidad exacta** (`KeyRingCreationProbSheet`: `[20, 20, 20, 20, 20]`).
  2. `Buffkind`: **Crecimiento fijo por nivel** hasta el Nivel Máximo actual (**Nv. 30**).
  - *Salto `v1.12.0` en Llaveros de Combate (~3.3x):* Los **12 Llaveros principales de combate** escalaron a **`+12.13%–+12.53%`** en Legendario Nv. 30 (y **`+9.86%–+10.21%`** en Épico Nv. 30), frente al antiguo `+3.90%–+4.30%` de `v1.10.1`. Construcción, Investigación, Entrenamiento, Hospital y Recolección mantuvieron sus escalas base (`+4.68%–+8.60%` Leg).
- **Curva Oficial de EXP Nv. 1 ➔ 30 (`KeyRingLevelSheet` `v1.12.0`):**
  - La columna `Exp` representa la EXP por paso de nivel; la **EXP acumulada real** es `sum(Exp[1..N])`:
  - Nivel 1 a 10: **`27,000 EXP` acumuladas** (`6,480` paso 9➔10, idéntico a `v1.10.1`).
  - Nivel 1 a 20: **`419,460 EXP` acumuladas** (`69,243` paso 19➔20).
  - Nivel 1 a 30: **`3,049,306 EXP` acumuladas** (`418,862` paso 29➔30; en `v1.10.1` el total acumulado era `1,560,390 EXP`).
- **Poder de Combate (CP) a Nv. 30 (`v1.12.0` vs `v1.10.1`):**
  - *Común (1 ranura):* Nv.10 = `18,660` | Nv.20 = `87,128` | Nv.30 = **`456,851 CP`** (`36,660` en `v1.10.1`).
  - *Poco Común (2 ranuras):* Nv.10 = `44,760` | Nv.20 = `209,012` | Nv.30 = **`1,095,855 CP`** (`85,560` en `v1.10.1`).
  - *Raro (2–3 ranuras):* Nv.10 = `63,900` | Nv.20 = `298,373` | Nv.30 = **`1,564,459 CP`** (`123,900` en `v1.10.1`).
  - *Épico (3–4 ranuras):* Nv.10 = `107,370` | Nv.20 = `501,341` | Nv.30 = **`2,628,731 CP`** (`212,970` en `v1.10.1`).
  - *Legendario (3–4 ranuras):* Nv.10 = `128,220` | Nv.20 = `598,693` | Nv.30 = **`3,139,200 CP`** (`255,420` en `v1.10.1`).
- **Catálogo de 96 Sub-Estadísticas Equipables (`480` registros en `llaverosSubstats.json`):**
  - Categorías: *Rally*, *Ataque a Base*, *Defensa de Base*, *Guerra de Hierbas*, *Lab. de Vacunas* y *Saint Vale*.
  - En `v1.12.0`, las 96 sub-stats de combate escalaron ~3.3x (ej. `+13.39%–+14.45%` ➔ **`+47.14%–+48.20%`**), mientras las 14 sub-stats de economía/recolección mantuvieron su escala base.
- **Sistema de Recalibración y Reroll (`v1.12.0`):**
  - **Herramienta para cambiar potenciadores de llavero (`300006` / `Item_Key_Ring_Buff_Change.webp`):** Recalibra el **valor numérico** de una sub-estadística manteniendo el tipo de buff.
  - **Cupón para cambiar el valor de los Potenciadores del llavero (`300008` / `Item_Key_Ring_Buff_Reroll.webp`):** Cambia aleatoriamente el **tipo de sub-potenciador** equipado.

### B. Tesoros Míticos (`/herramientas` — Calibrados con `LordTreasureSheet` y Excel)
Artefactos mejorados con *Fragmentos Dorados*, *Pulidores*, *Planos* y *Pulidores Avanzados* desde `Common` hasta `Mythic++++ T4` (`46` niveles por pieza × `6` piezas):
- **Corrección Auditoría Excel (`treasures.ts`):** Corregidas las 16 filas de `Mythic T1` a `Mythic+++ T4` donde el 4.º sub-paso costaba más que los 3 primeros (ej. `Mythic T1`: `530 / 85 / 10`, `Mythic+++ T4`: `1,070 / 180 / 25`; `Mythic++++ T4`: `180,000 / 1,950 / 325 / 40`).
- **Total Exacto (×1 pieza / ×6 piezas):** `2,150,000` (`12,900,000`) Fragmentos, `24,320` (`145,920`) Pulidores, `4,670` (`28,020`) Planos y `440` (`2,640`) Pulidores Avanzados.

### C. Joyas y Gemas (`/herramientas`)
Se refinan hasta `Mythic++++` (`18` slots totales):
- Coste exacto por slot (`16` rangos verificados): `5,035` *Joyas en Bruto*, `5,350` *Herramientas de Tallado*, `260` *Herramientas Avanzadas* (`×18` slots = `90,630 / 96,300 / 4,680`).

### D. Mansión 1–30 y Prestigio Luminio P1–P10 (`/herramientas` & `/guias/mansion-nivel-1-a-30`)
Tras alcanzar Nv. 30 base (donde Mansión Nv. 20 y Nv. 30 requieren además `60,000` y `120,000` de *Rare Earth*), los edificios principales ascienden por `P1–P10` (`5` sub-etapas × `20%`):
- Regla de requisitos para Mansión `P(N)`: **Centro de Alianza `Lv.(N-1)`** + edificio rotativo (*Laboratorio* P1 ➔ *Campo de Tiro* P2/P5/P8 ➔ *Cuartel Infantería* P3/P6/P9 ➔ *Taller Pesado* P4/P7/P10). Desde `P6` exige **Luminium Composite** además de Piedras de Luminio y millones de Comida, Madera, Hierro y Petróleo.

### E. Investigación de Luminio (`/herramientas`)
Árbol de 3 ramas (*Atacante*, *Defensor*, *Ranger*) vinculado al nivel del *Lumi Lab* (`Lv.8 = 988`):
- **Coste verificado (1 rama / 3 ramas):** `27,314` (`81,942`) *Polvo de Luminio* y `21,010` (`63,032`) *Piedras de Luminio* (ratio exacto `Polvo / 1.3`).
- **Requisitos Oficiales por Nivel (`ResearchLevelSheet` `v1.12` — `src/data/luminio.ts`):** No exige subir los nodos padre al máximo para avanzar:
  - *Entrenamiento de Líder (1–5):* Lab P1.
  - *Disparo/Golpe/Bombardeo & Salud (1–8):* Nv.1 pide Líder `3`, Nv.2 Lab `P2`, Nv.4 Líder `4`, Nv.5 Lab `P3` + Líder `5`, Nv.7 Lab `P4`, Nv.8 Lab `P5`.
  - *Unidad de Luminio (1–12):* Nv.1 pide Lab `P4` + ambos padres `6`, Nv.4 Lab `P5`, Nv.7 padres `7`, Nv.8 padres `8`.
  - *Laterales Concentrado/Armadura/Escudo (1–12):* Nv.1 pide Lab `P3` + padre `6`, Nv.3 Lab `P4`, Nv.7 Lab `P5` + padre `7`, Nv.8 padre `8`.
  - *Tropa T11 (1/1) & Post-T11 (1–10):* Lab `P5` + los 3 nodos de fila 2 en `12/12`.

### F. Héroes, Equipamiento +20 y Centro de Conversores (`/heroes/:id`, `/conversores`)
- **Despertar de Operativos (Archivos / Contratos):** Reclutar (`10`) + `0★→6★` (`1,075` archivos acumulados) y EXP Nv. 1➔80 (`23,842,540 EXP`).
- **Equipamiento Normal (+1 a +20):** Nv. 0➔100 (`73,320 EXP` por slot), `2,100` Piezas de mejora (`+1..+20`) y `55` *Armas Legendarias* (`+11..+20`, ×4 slots = `220`). **Arma Exclusiva Nv. 1–10:** `275` fragmentos.
- **Conversores Tácticos (`/conversores`):** 7 reglas de *Intercambio de Tesoros* con cupo semanal (`50/500/1,000`), Aceleradores (`~30 pts/min` Cumbre de Ases), *Mochila de Recursos Seguros* y *Luminio (1.3)*.

---

## 3. Sistema de Ruinas y Villanos Maestros (`v1.12.0` — `/guias/ruinas-y-villanos-maestros`)
- **Nuevo Edificio de Asentamiento:** **Ruinas** (`T_Villain_Base_01.webp`, `Villain_BG_01_High.webp`).
- **Costes Exactos de Habilidad (`7501` *Mejorador de habilidad*) y Ruptura (`7502/7503/7504` *Poción de avance I / II / III*):**
  - **Jack Krauser (Villano Tipo 1 — Tope Nv. 70 / Skill 7):** `541,815` Mejoradores | `1,993` Poción I | `425` Poción II | `128` Poción III.
  - **Excella Gionne (Villano Tipo 1 — Tope Nv. 80 / Skill 8):** `840,135` Mejoradores | `2,873` Poción I | `625` Poción II | `248` Poción III.
  - **Albert Wesker (Arch-Villano Maestro Tipo 2 — Tope Nv. 100 / Skill 10):** `1,954,025` Mejoradores | `6,161` Poción I | `1,251` Poción II | `698` Poción III.
- **Mecánica de Despertar (`Catalizador normal 7505` vs `Catalizador avanzado 7506`):** Probabilidades oficiales (`Sube / Igual / Baja`):
  - **Común (Tope `0.15`, Nv. 1):** `70% / 25% / 5%` Normal — `90% / 5% / 5%` Avanzado.
  - **Poco Común (Tope `0.30`, Nv. 20):** `55% / 40% / 5%` Normal — `80% / 15% / 5%` Avanzado.
  - **Raro (Tope `0.50`, Nv. 30):** `40% / 55% / 5%` Normal — `65% / 30% / 5%` Avanzado.
  - **Épico (Tope `0.75`, Nv. 40):** `25% / 70% / 5%` Normal — `50% / 45% / 5%` Avanzado.
  - **Legendario (Tope `1.00`, Nv. 50):** `15% / 80% / 5%` Normal — `35% / 60% / 5%` Avanzado.

---

## 4. Sistema de Aspectos de Héroe (`HeroSkin` — `v1.12.0`)
- **Aspectos Oficiales (100 niveles c/u, bonos +5%–+50% en stat de tropa y estadísticas globales):**
  - Claire Redfield: `Elza Walker` (`Portrait_CLAIRE_L01_SKIN_01.webp`)
  - Ashley Graham: `Armadura de Caballero` (`Portrait_ASHLEY_L01_SKIN_01.webp`)
  - Ada Wong: `Vestido de noche` (`Portrait_ADA_L01_SKIN_01.webp`)
- **Moneda:** *Puntos de aspecto de héroe* (`Item_Point_HeroSkin.webp`).

---

## 5. Eventos Principales del Juego
- **Repeler a Mortem (`/guias/repeler-a-mortem`):** Jefe mundial de alianza (Fases de Radar, Escudo vs Rallies y Aturdimiento).
- **Cumbre de Ases / Ace Summit Remodelado 7 Días (`/guias/cumbre-de-ases`, `/herramientas?tab=training`):** 7 días oficiales (`EventPointsCalculator.tsx` & `eventPointsData.ts`): D1 Poder/Luminio (`15,000` Compuesto, `1,000` Piedra, `600` Polvo, `10` CP Const/Inv, `1` CP Tropas), D2 Ruleta (`3,000`) + Archivos (`1k/2k/10k/150k`) + Recolección (`4 pts`), D3 Entrenar Tropas T1–T11 (`6..103 pts/ud` + OCR), D4 Kits Míticos (`20,000`) + Joyas (`50/pt`) + Recolección/Inv, D5 Poder/Luminio + Comp. Equipamiento (`5,000`) + Frag. Exclusiva (`10,000`), D6 Tesoros (`25/pt`) + Infectados (`600`) + B.O.W. (`1,500`) + Pociones I/II/III (`600/3k/6k`) + Catalizadores (`1k/12k`), D7 Luminio + Archivos + Aceleradores (`30 pts/min`).
- **SvS · Preparación 5 Días (`/herramientas?tab=training&mode=svs` — Verificado v1.13.1):** D1 Joyas (`70/pt`) + Luminio (`30,000` Compuesto, `2,000` Piedra, `1,000` Polvo) + Aceleradores (`30 pts/min`), D2 Luminio (`30k/2k/1k`) + Aceleradores (`30 pts/min`) + Ruleta (`8,000`) + Archivos (`350/1,220/3,040/150,000`) + Recolección (`2 pts`), D3 Pociones de Avance I/II/III (`600/3,000/6,000`) + Catalizadores (`1,000/12,000`) + B.O.W. Líder (`30,000`) + Infectados Nv. 1–30 (`9,000–12,000`), D4 Joyas (`70`) + Comp. Equipamiento (`4,000`) + Frag. Exclusiva (`8,000`) + Kits Míticos (`100,000`) + Entrenar Tropas T1–T11 (`3..75 pts/ud`), D5 Tesoros (`36/pt`) + Equipamiento (`4k/8k/100k`) + Luminio (`30k/2k/1k`) + Aceleradores (`30 pts/min`).
- **Puente "Enviar a AS / SvS" (`SendToEventButton.tsx` + `eventPointsBridge.ts`):** Todas las calculadoras clave (*Mansión P1–P10*, *Árbol de Luminio*, *Villanos*, *Equipamiento de Héroe*, *Estrellas de Operativo* y *Conversor de Aceleradores*) incluyen envío en 1 clic con vista previa de puntos exactos y modo `Sumar (+)` / `Reemplazar (=)` hacia `/herramientas?tab=training&mode=...&day=...`.
- **Guerra de Hierbas (`/guias/guerra-de-hierbas`):** Control de zonas y hierbas Verdes/Rojas/Amarillas.
- **Copa Lab. Vacunas, 1er Aniversario, Minijuego Plinko, Bingo de Temporada y Hot Time (`v1.10.1`–`v1.12.0`).**

---

## 6. Estado de Sistemas Fase 2 (v1.12.0 — Implementados + QA Visual)
Todos los sistemas de progresión mítica y calculadoras de **Fase 2** derivados de `v1.12.0` y `RESU_Reference_Sheet.xlsx` quedaron integrados (detalle técnico completo en `docs/second-brain/05_PHASE2_MYTHIC_SYSTEMS_V1_12.md`):
0. **Estado del QA Visual:**
   - *Resuelto (`src/utils/unitIcons.ts`):* Mapeo unificado de clases (`Atacante`, `Ranger`, `Defensor`) en `Operativos.tsx`, `OperativoDetalle.tsx`, `TierList.tsx`, `Comparador.tsx` y `LuminioTree.tsx`, además de `initReactI18next` en `AdminDashboard.test.tsx`.
   - *Único Pendiente Externo (`P2-0` — Artes verticales cuerpo completo Gen 6):* Sustituir `Portrait_*.webp` (`128×128`) de `albert-wesker`, `agente-leon` y `ada-re4` en `imageUrl` cuando se ensamblen/capturen sus renders Spine `2048×2048` en `public/operativos/`.
1. **Equipamiento Mítico `Nv. 101–200` (IMPLEMENTADO en `EquipamientoView.tsx` & `weaponCalculators.ts`):** Soporte completo hasta `Nv. 200` (`1,568,474` EXP total `0→200`, `+20` sync, `150` Kits Míticos ID `7304`, `35` armas legendarias extra, hitos `120/140/160/180/200`) + **Explorador de 25 Edificios Nv. 1–30, Sub-etapas `.1–.5` y `Rare Earth`** en `MansionCalculator.tsx`.
2. **Aspectos / Skins de Héroe `HeroSkin` Lv. 1–100 (IMPLEMENTADO en `HeroSkinView.tsx` & `heroSkins.ts`):** Tarjeta interactiva en `/heroes/claire`, `/heroes/ashley` y `/heroes/ada` (`+5% → +50%` ATK Todas las Tropas, `49,690` Monedas `44001`, `950` Archivos, `105,000 → 1,050,000` BP).
3. **Calculadora de Villanos y Simulador de Despertar (IMPLEMENTADO en `VillainsCalculator.tsx` & `/herramientas?tab=villains`):** Curvas completas de Krauser (`1–70`), Excella (`1–80`) y Wesker (`1–100`) + matriz de Despertar Normal (`7505`) y Avanzado (`7506`).
4. **Crecimiento Mítico `Hero Lv. 80→100` & `6★→8★` (IMPLEMENTADO en `OperativoDetalle.tsx`, `Comparador.tsx`, `calculators.ts` & `operativos.json`):** `107,182,540` EXP (`1→100`), `2,100` archivos (`6★→8★`), `145` Archivos Míticos (`Item 7203` / `50:1`), Pasiva Mítica `5% → 100%` (`Icon_Vip_Skill_04.webp`) y toggle comparativo `Nv. 80 vs Nv. 100` + `Aspecto +50%` en `/comparador`.
5. **Economía y Meta Fase 2 (IMPLEMENTADO):** `723` Investigaciones Base (`WAR/DEVELOPMENT/ECONOMY`) + CP real de Luminio (`54,012,000` total ×3 ramas) en `Calculadoras.tsx` & `LuminioTree.tsx`; Conversor de Joyas `2:1 / 40:1` y Archivos `50:1` en `Conversores.tsx` (`jewels_files`) con presets `×1 / ×3 / ×6 / ×18`; `14` Sub-stats de Economía (`550` filas totales / `110` sub-stats) en `/llaveros`; y Checklist de `146` Misiones `Alliance Bond` en `/guias/cumbre-de-ases`.
