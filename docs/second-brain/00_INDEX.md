# 🧠 RESUDB — Second Brain (Índice Maestro)

Este directorio funciona como la **Memoria Persistente (Second Brain)** del proyecto **Resident Evil: Survival Unit Wiki & Database Hub (`resudb.com`)**.
Su objetivo es que tanto el asistente de programación como la IA integrada (**Red Queen / Gemini**) puedan consultar rápidamente el contexto del juego, las rutas de la web y el historial de parches sin saturar la ventana de contexto.

---

## 📂 Estructura de Archivos del Second Brain

1. **[01_GAME_CONTEXT_AND_MECHANICS.md](./01_GAME_CONTEXT_AND_MECHANICS.md)**
   - Clases de tropa (*Defensor*, *Atacante*, *Ranger*), sistemas de crecimiento (**Llaveros v1.12.0 a `3,049,306 EXP` / `3,139,200 CP` + Recalibración**, *Tesoros Míticos calibrados*, *Joyas*, *Luminio*, *Mansión P1–P10*, *Ruinas y Villanos Maestros*, *Hero Skins*, *Conversores*), eventos (*Repeler a Mortem*, *Cumbre de Ases*, *Guerra de Hierbas*, *1er Aniversario*) y **Backlog Verificado de Fase 2**.
2. **[02_OPERATIVES_AND_TIERLIST_META.md](./02_OPERATIVES_AND_TIERLIST_META.md)**
   - Catálogo de los **34 Operativos (incluyendo Gen 6: Albert Wesker + VIP Gran Maestro, Agente Leon S. Kennedy, Ada Wong RE4)** con valores Nv.1–Nv.5 verificados, fondos, voces, **Equipos Meta 5v5 reales** y Tier Lists vigentes (`BSAA Chris` y `Sheva` en `S`, Gen 6 en `SS` tentativo).
3. **[03_SITE_ROUTES_AND_KEYWORDS.md](./03_SITE_ROUTES_AND_KEYWORDS.md)**
   - Mapa completo de rutas (`/noticias/parche-v1-12-0-wesker-ruinas-llaveros`, `/guias/ruinas-y-villanos-maestros`, `/conversores`, etc.), estándar visual y diccionario de **Palabras Clave Inteligentes (`SmartText.tsx`)**.
4. **[04_DATAMINE_AND_PATCH_WORKFLOW.md](./04_DATAMINE_AND_PATCH_WORKFLOW.md)**
   - Procedimiento de extracción sin pérdida (`UnityPy` + `lz4` + `msgpack`) en `D:\Proyecto de juego` y registro cronológico de parches (`v1.10.1`, `v1.12.0` + Auditoría Excel `RESU_Reference_Sheet.xlsx`).

5. **`05_PHASE2_MYTHIC_SYSTEMS_V1_12.md`** *(Sistemas Míticos y Calculadoras Fase 2)*
   - Progresión Mítica de Héroes (`Nv. 80→100`, `6★→8★`, `145` Archivos Míticos `7203`, Pasiva `5%–100%`), Aspectos (`HeroSkin` 1–100), Equipamiento Mítico (`Nv. 101–200`, `150` Kits `7304`), Villanos (`Krauser/Excella/Wesker`), `723` Investigaciones Base, `CP` de Luminio (`54,012,000`), `25` Edificios (`Rare Earth`), Intercambios `2:1 / 40:1 / 50:1`, `110` Sub-stats (`550` filas) y `146` Misiones `Alliance Bond`.
6. **[06_REPEL_MORTEM_REWORK_GUIDE.md](./06_REPEL_MORTEM_REWORK_GUIDE.md)** *(Guía Maestra Remodelación Repeler a Mortem v1.13.1)*
   - Mecánicas reales del rework extraídas de `v1.13.1`: 4 ranuras exclusivas, bucle Defensa (`0.5×` solo / `0.2×` rally) ⇄ Groggy (`1.5×` solo / `0.6×` rally × `1.5×` debilidad = `2.25×`), barra de defensa (`180`, `+15%`/ciclo, Grieta `+100%`), heridos graves (`36.8%` vs `2.0%`), fatiga de héroes (`+25` Escudo/Rally vs `+12` Groggy, reset `2:00`), Buffs de Alianza Nv. 1–10 (`×1.1` → `×9.5`), presets de tropa `70/15/15` y `60/20/20`, stacking de Villanos + Estuche Umbrella (`+90.35%`), protocolo minuto a minuto y grados de daño `1–30` (`500K` → `60B`).
7. **[07_COMBAT_FORMULA_AND_ENGINE_CONSTANTS.md](./07_COMBAT_FORMULA_AND_ENGINE_CONSTANTS.md)** *(Motor de Combate 100 Turnos & Constantes `Strat_constant` v1.13.1)*
   - Fórmula de daño (`N^0.6`, coef `1.8`, correcciones `1:1:1:1`), triángulo de ventaja (`+20%` / `-10%`), crítico máx. `×2.0`, evasión máx. `20%`, regla Top-4 Joiners Slot 0 en Rallies, ratios de heridos/muertes por modo y constantes exactas de `EventWorldBossCommonSheet` (`Groggy 2:00 → -15s → 1:15`, fatiga `25` vs `12`).
