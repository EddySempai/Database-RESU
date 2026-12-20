# 📦 Flujo de Datamine y Registro de Parches

## 1. Procedimiento de Extracción de Nuevas Versiones (`D:\Proyecto de juego`)
1. Descomprimir el archivo `.apk` o `.xapk` de la nueva versión en `D:\Proyecto de juego\<version>`.
2. Ejecutar `extract_patched.py` (con el parche de `fsspec` para Unity 6) para extraer todos los `Sprite` y `Texture2D` a formato `.webp`.
3. Ejecutar `extract_audio.py` para extraer `AudioClip` a `.wav`.
4. Ejecutar `organize.py` para clasificar por prefijo (`Icon`, `Char`, `Skin`, `Event`, `Banner`, `Weapon`, etc.).
5. Ejecutar `cleanup_duplicates.py` comparando contra la versión base para conservar únicamente los archivos 100% nuevos de ese parche.
6. **Extracción sin pérdida de `TextAsset` (`data.bundle` — Tablas y Localización):**
   - En UnityPy, **nunca** usar `m_Script.encode('utf-8', errors='ignore')` porque elimina los bytes `>= 0x80` del flujo binario LZ4/MessagePack.
   - Usar siempre `raw = obj.read().m_Script.encode('utf-8', 'surrogateescape')`:
     - Para hojas de datos (`*Sheet`): descomprimir el bloque `ExtType(99)` con `lz4.block.decompress` y desempaquetar con `msgpack.unpackb`.
     - Para localización (`LocalizeText_*_Spa`, `LocalizeText_*_Eng`, `LocalizeText_*_Jpn`): desempaquetar directamente el array `[key, value]` con `msgpack.unpackb(raw, strict_map_key=False)`.

---

## 2. Historial de Parches Extraídos y Despliegues

### Versión `1.10.1` (`D:\Proyecto de juego\cosas_v1_10_1\Sprite`)
- **Total de activos nuevos únicos:** 507 imágenes `.webp` y 24 audios `.wav`.
- **Despliegue de las 3 Fases Tácticas (`/noticias/gran-actualizacion-3-fases-wiki`):** Mansión P1–P10, Centro de Conversores (`/conversores`), Base de Datos de 42 Llaveros (`/llaveros` — curva `v1.10.1` de `1,560,390 EXP` acumulada a Nv.30 y `255,420 CP`), iconos oficiales de recursos y aceleradores.

### Versión `1.12.0` (`D:\Proyecto de juego\cosas_v1_12\Sprite` & `datamine_v1_12/`)
- **Activos nuevos únicos:** 967 imágenes `.webp` y 27 audios `.wav` (tras purgar 11,996 duplicados), además de **882 tablas JSON** (+50 tablas nuevas respecto a `v1.10.1`).
- **Auditoría Cruzada con `RESU_Reference_Sheet.xlsx` (16 hojas):**
  - Verificados al 100% *Joyas* (`5,035/5,350/260` por slot), *Polvo Luminio* (`27,314/81,942`), *Hero EXP 1–80* (`23,842,540`), *Weapon EXP 0–100* (`73,320`), *Conversores* (7 reglas) y *Mansión L1–L10* (`Lumi Lab L8 = 988`).
  - **Bug detectado y corregido en `src/data/treasures.ts`:** Las 16 filas de `Mythic T1` a `Mythic+++ T4` usaban redondeo del primer sub-paso en vez de `LordTreasureSheet` real (ej. `528/84/8` ➔ **`530/85/10`** en `Mythic T1`; total exacto `×6`: `12,900,000 / 145,920 / 28,020 / 2,640`).
- **Rectificación Matemática & Rebalanceo de Llaveros (`llaverosProgression.ts`, `llaveros.json`, `llaverosSubstats.json`, `Llaveros.tsx`):**
  - Aclaración definitiva: `Exp` en `KeyRingLevelSheet` es **por nivel**, por lo que la EXP acumulada Nv.1➔30 es `sum(Exp)` = **`3,049,306 EXP`** en `v1.12.0` (`418,862` en el paso 29➔30; `1,560,390 EXP` en `v1.10.1`).
  - CP Oficial a Nv. 30: Común `456,851`, Poco Común `1,095,855`, Raro `1,564,459`, Épico `2,628,731`, Legendario **`3,139,200 CP`**.
  - 12 buffs principales de combate escalados a **`+12.13%–+12.53%`** Legendario (`+9.86%–+10.21%` Épico) y 480 sub-stats actualizadas.
  - Recalibración (`300006` / `300008`) integrada en `Llaveros.tsx`, `guiasData.ts` (`guia-maestra-llaveros`) y Excel regenerados (`public/Llaveros_EXP_Poder_30_Niveles.xlsx` y `D:\Proyecto de juego\Llaveros_Progression_Niveles_1_a_30.xlsx`).
- **Operativos Gen 6 (`operativos.json` ES/EN/JA & `OperativoDetalle.tsx`):**
  - Reemplazados todos los `{0}/{1}` de `albert-wesker`, `agente-leon` y `ada-re4` con valores oficiales Nv.1➔5.
  - Añadida habilidad VIP de Wesker `Gran Maestro` (`253003`, `3%–18%`, `public/icons/skill/Icon_Vip_Skill_00.webp`).
  - Copiados fondos (`Character_bg_14.webp`, `Character_bg_15.webp`) y voces (`agente-leon_{en,ja}.wav`, `ada-re4_{en,ja}.wav`). *(Wesker no incluye archivo `cv_hero_*` de voz en el paquete v1.12).*
- **Tier List & Meta Teams (`tierlistData.ts` & `TierList.tsx`):**
  - `bsaa-chris` y `sheva` degradados a **`S`** en las tablas PvP/PvE; Gen 6 en **`SS`** (`S` en Early Game); reemplazo del mock team por **META #1 (Trinidad Gen 6)** y **META #2 (Escuadrón BSAA & Control)**.
- **Editorial, Traducciones & SEO:**
  - Publicado boletín destacado `/noticias/parche-v1-12-0-wesker-ruinas-llaveros` y píldora en `Hero.tsx` (`/noticias/gran-actualizacion-3-fases-wiki` pasa a archivo).
  - Publicada guía **`/guias/ruinas-y-villanos-maestros`** (costes de Krauser `541,815`, Excella `840,135`, Wesker `1,954,025` y tasas de Despertar `7505` vs `7506`).
  - Actualizados `src/locales/{es,en,ja}/translation.json` (`34 operativos`, `v1.12.0`, `3,049,306 EXP`), `SmartText.tsx` y `public/sitemap.xml`.
- **Activos Copiados a `public/` en `v1.12.0`:**
  - `public/operativos/bg/Character_bg_14.webp`, `Character_bg_15.webp`
  - `public/audio/voices/agente-leon_{en,ja}.wav`, `ada-re4_{en,ja}.wav`
  - `public/icons/skill/Icon_Vip_Skill_00.webp`
  - `public/noticias/Villain_BG_01_High.webp`, `Event_1st_2nd_BG_01.webp`, `Lucky_Box_Wesker.webp`
  - `public/guias/T_Villain_Base_01.webp`, `Item_Villain_Awakening_Normal.webp`, `Item_Villain_Awakening_Advanced.webp`, `Item_Villain_Breakthrough_Basic.webp`, `Item_Villain_LevelUp.webp`

### Assets y Módulos Añadidos en Fase 2 (`v1.12.0` + `RESU_Reference_Sheet.xlsx`)
- **Sprites `.webp` copiados desde `D:\Proyecto de juego\cosas_v1_12\Sprite`:**
  - `public/recursos/UI_Icon_Hero_Piece_Almighty_Mythic.webp` (`Item 7203`), `UI_Icon_Hero_Mythic_Equip_Kit.webp` (`Item 7304`), `Item_Point_HeroSkin.webp` (`Item 44001`), `Item_Villain_LevelUp.webp` (`7501`), `Item_Villain_Breakthrough_{Basic,Middle,Advanced}.webp` (`7502/7503/7504`).
  - `public/icons/skill/Icon_Vip_Skill_04.webp`, `Icon_VillainSkill_101.webp`, `Icon_VillainSkill_102.webp`, `Icon_VillainSkill_103.webp`.
  - `public/portraits/HeroSkin_{CLAIRE,ASHLEY,ADA}_L01.webp`.
- **Nuevos módulos de datos (`src/data/`) y lógica (`src/utils/`):**
  - `heroSkins.ts`, `villainsData.ts`, `luminioCpData.ts`, `researchTreesData.ts` (`723` filas), `baseBuildingsData.ts` (`518` filas / `25` edificios), `allianceBondData.ts` (`146` misiones), `exchangeRulesP2.ts`, y extensión de `llaverosSubstats.json` a `550` entradas (`110` sub-stats), `operativos.json` (`ES/EN/JA`), `calculators.ts`, `weaponCalculators.ts` y `calculators.test.ts`.
- **Nota de Verificación Excel:** En la hoja `'Cheat Sheet'` de `RESU_Reference_Sheet.xlsx`, la celda `R26 C32` mostraba una fórmula de suma incompleta (`15,681,500`); sumando sus filas `R15..R24` y contrastando contra `ResearchLevelSheet.json`, el total real es **`18,004,000` CP por rama** (**`54,012,000` CP** acumulando las 3 ramas), registrado en `luminioCpData.ts`.

### Versión `1.13.1` (`D:\Proyecto de juego\versiones\datamine_v1_13_1/` & `cosas_v1_13_1/`)
- **Extracción:** 660 tablas JSON (formato 8-byte header `[u32 uncomp][u32 comp]` + LZ4 block → UTF-8 JSON) + 42 archivos de localización (`16,812` claves ES/EN/JA) + 320 sprites nuevos + 24 sprites clave dirigidos (`HUNK`, `LE 5`, `Ada Skin`, `ProfileISkin35/47`, 5 nuevos Llaveros).
- **HUNK (`106304`, Gen 6 Atacante ArchVillain):** Añadido como operativo #35 en `operativos.json`, `villainsData.ts` (`VillainsCalculator.tsx` con `GrowthGroupKind 101` Nv. 1–100 y `SkillKind 104` Lv. 1–10 `+2.5% → +10.0%`), `EquipamientoView.tsx` (`LE 5` / `13022`), `heroCardBg.ts` (`ArchVillain`), `tierlistData.ts` (`SS`), `TierList.tsx` (META #1 sin duplicados), `SmartText.tsx` y `sitemap.xml`.
- **Llaveros Legendarios Nv. 100 + 5 Nuevos Llaveros:** `llaverosProgression.ts` y `Llaveros.tsx` extendidos hasta Nv. 100 (`53,000,045 EXP`, `23,770,860 CP`, 3 nuevos ítems EXP `1k/10k/100k`). Activados los 5 nuevos Llaveros en `llaveros.json` (`34`, `07`, `09`, `23`, `11` — *Estuche Umbrella* hasta `+90.35%` en Repel Mortem).
- **Atuendo de Ada Wong & Cambios de Meta:** `heroSkins.ts` (`isActive: true`, `SKIN_UNLOCK_COST_COINS = 2000`), `HeroSkinView.tsx`, corrección de descripción de Jake Muller (`No hago descuentos.` → inmunidad a Control de Masas), guías `repeler-a-mortem` y `ruinas-y-villanos-maestros`, y boletín visual `/noticias/parche-v1-13-1-hunk-llaveros-100-ada-skin` (incluyendo bug fix de Ada RE:4 `Grappling Gun`).
- **Modelos 3D GLB de Skins (`Skin3DViewer.tsx`) & Animaciones en Vivo Spine 2D v4.1.24 (`Spine2DViewer.tsx`):**
  - Exportados los 3 atuendos activos en **3D GLB** (`public/models/{ada,claire,ashley}-skin.glb`, ~460–600 KB) y **2.5D Spine** (`public/spine/{claire,ashley,ada}-skin/`) mediante `export_skin_glb.py` y `export_active_skin_spines.py`, integrados en el nuevo `HeroSkinView.tsx` remodelado (vitrina interactiva 2 columnas con selector directo **2.5D En Vivo ↔ Modelo 3D ↔ Retrato**, calculadora de monedas/archivos con opción de incluir desbloqueo `+2,000` y barra clicable de hitos `Nv. 1 / 25 / 50 / 75 / 100`).
  - Exportados también los **3 atuendos ocultos inéditos** (`leon-skin` y `rebecca-skin` en 3D GLB + 2.5D Spine, y `jill-skin` — traje clásico RE3 — en 3D GLB `public/models/jill-skin.glb`, aún sin Spine 2.5D en `v1.13.1`) mediante `export_hidden_skins.py` y `export_jill_skin.py`, marcados con `devOnly: true` en `src/data/heroSkins.ts` para que **solo se muestren en vista local (`localhost`)** y nunca en producción.
  - Generadas tarjetas Gen 6 de cuerpo entero renderizando en estático (frame 0 de `000_Idle` con transparencia real + drop-shadow + difuminado inferior, `600×900` `.webp`) sus rigs Spine 2D mediante `D:\Proyecto de juego\scripts\capture_gen6_spine_cards.py` (`public/operativos/character-{AgentLeon,AdaRE4,HUNK}-visual.webp`, `44–58 KB`) para `/heroes`.
  - Extraídos los **35 de 35 operativos** en formato **Spine 2D v4.1.24** desde `v1.13.1` (`bundles\char\spine\{hero,collabo}\*\*.skel.bytes.bundle` con `surrogateescape` + `.atlas` y `Texture2D` nativas desde `bundles\char.bundle`, convertidas a `.webp` de alta calidad respetando el `size:W,H` exacto de cada `.atlas`, 25.71 MB en total) mediante `D:\Proyecto de juego\scripts\extract_all_hero_spines.py`.
  - Conectados en `src/data/heroSpineData.ts`, `OperativoDetalle.tsx` y `EquipamientoView.tsx` en modo `frameless` (canvas transparente, bucle `000_Idle`, máscara inferior degradada, drop-shadow y respeto automático a `useMotion().animationsEnabled`), más reglas de caché CDN en `vercel.json` para `/models/*` y `/spine/*`.
- **Relleno completo de porcentajes oficiales en habilidades (ES/EN/JA):** Reemplazados todos los placeholders `{0}/{1}` restantes (`98` ES, `145` EN, `145` JA; `0` pendientes) en `src/data/operativos.json` y `src/locales/{en,ja}/operativos.json` con los rangos reales Nv. 1 → Nv. máx de `HeroSkillDescSheet.json` (`v1.13.1`, respetando `SkillValueType` `0=%`, `1=segundos`, `2=entero plano`) mediante `D:\Proyecto de juego\scripts\fill_all_skill_placeholders.py`.
- **Descripciones oficiales de Habilidades Activas de Villanos (`villainsData.ts` & `VillainsCalculator.tsx`):** Integrados nombres y descripciones oficiales ES/EN/JA de las 4 habilidades activas (`Poder del cuerpo sagrado` +2.5%–7% Salud, `Mando de la reina` +15%–30% Vel. despliegue y -1.5%–5% Penetración enemiga, `Jaque mate` +1,500–15,000 Capacidad de despliegue — corrigiendo el formato plano vs `%` —, y `Halcón Nocturno` +2.5%–10% Ataque; todas con 2h duración y 20h enfriamiento) con interpolación en vivo según el slider de nivel objetivo.
- **Remodelación Visual y Animada de Guías (`GuideMotionVisuals.tsx`, `GuiaDetalle.tsx`, `guiasData.ts`):** Eliminado el formato de checklist/listas con casillas y reemplazado por un lector editorial narrativo con mini-escenas animadas interactivas (*hyperframe explainers*). Estrenado en `/guias/repeler-a-mortem` con 4 escenas en vivo (`mortem-prep-convoy` con camiones de recolección + buff `+50%` y barra de Buff de Alianza Nv. 1–10; `mortem-shield-groggy` con Escudo vs Groggy `×4.5`, Grieta `-44` y 4 ranuras exclusivas; `mortem-troop-ratio` interactivo `70/15/15` vs error `100%`; `mortem-villains-combo` de los 4 Villanos + Estuche Umbrella) y sprites oficiales en `public/guias/motion/`.
