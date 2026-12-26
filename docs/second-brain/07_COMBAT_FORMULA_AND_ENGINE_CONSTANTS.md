# ⚔️ Motor de Combate (100 Turnos), Fórmulas y Constantes Oficiales (`v1.13.1`)

> **Fuente verificada:** `Strat_constant` (`Data.BattleCommonSheet`, `Data.EventWorldBossCommonSheet`, `Data.TroopCommonSheet`, `Data.FieldEntityCommonSheet`) descomprimido (`gzip`) directamente desde los bundles oficiales `v1.13.1`.

---

## 1. Fórmula y Parámetros del Combate de 100 Turnos (`Data.BattleCommonSheet`)

- **Máximo de turnos por combate:** `MaxBattleTurn = 100`.
- **Fórmula de daño y escalado de tropas:**
  - `BattleFormulaExponent = 0.6` — La cantidad de tropas escala con **potencia `N^0.6`** (rendimientos decrecientes por volumen puro: duplicar tropas multiplica el daño por `2^0.6 ≈ 1.516×`, lo que explica por qué el Tier y los multiplicadores de estadísticas pesan más que el relleno de Tier bajo).
  - `BattleFormulaCoefficient = 1.8`
  - `BattleFormulaAtkCorrection = 1` | `DefCorrection = 1` | `HpCorrection = 1` | `LetCorrection = 1` — Las 4 estadísticas base (**Ataque**, **Defensa**, **Salud**, **Penetración/Letalidad**) tienen peso simétrico `1:1:1:1`.
  - `MinimumDamage = 1`.
- **Críticos, Evasión y Contraataque:**
  - `MaxCriticalDamageMultiplier = 2` (tope de multiplicador crítico = **`×2.0`**).
  - `MaxHitProbability = 100` | `MaxDodgeProbability = 20` (`20%` máx.) | `MaxDodgeCount = 3`.
  - `CounterDamageRatio = 50` (`50%` de daño en contraataque).
- **Triángulo de Ventaja / Penalización entre Tropas:**
  - **Defensor (Infantería)** vs **Ranger (Rifle):** **`+20%`** | vs **Atacante (Pesado):** **`-10%`**.
  - **Ranger (Rifle)** vs **Atacante (Pesado):** **`+20%`** | vs **Defensor (Infantería):** **`-10%`**.
  - **Atacante (Pesado)** vs **Defensor (Infantería):** **`+20%`** | vs **Ranger (Rifle):** **`-10%`**.
- **Regla de Habilidades en Concentración (Rally):**
  - `BattleRallyMemberHeroSkillSlot = 0` | `BattleRallyMemberHeroSkillCount = 4`.
  - Solo se activan las **habilidades de campo del Slot 0 (1.ª habilidad)** de los **4 miembros unidos con el mayor nivel de habilidad** (los *Top 4 joiners*).
- **Heridos Graves y Muertes por Modo:**
  - **PvP Ataque:** `10%` heridos graves / **`35%` muertes**.
  - **PvP Defensa:** `35%` heridos graves / **`0%` muertes** (mientras haya espacio en hospital).
  - **PvE / Defensa de Alianza:** `0.2%` heridos graves / `0%` muertes.
  - **Asalto Lab. Vacunas:** `45%` ataque / `35%` defensa / `30%` edificios / `0%` muertes.
  - **En Busca de Hierbas:** `35%` heridos graves / `0%` muertes.
- **Velocidad de Marcha y Distancias:**
  - `BattleTroopMoveSpeed = 11` | `FieldMoveSpeedPivotValue = 10` | `BattleReconMoveSpeed = 5` | `DivisionRetreatMoveSpeed = 100`.
  - `MarchBattlePowerCoefficient = 1.16`.

---

## 2. Parámetros Exactos de Repeler a Mortem (`Data.EventWorldBossCommonSheet`)

- **Tiempos oficiales:**
  - `WorldBossReadyDuration = 00:03:00` (preparación/invocación).
  - `WorldBossPlayTime = 00:30:00` (30 minutos exactos de combate).
  - `WorldBossGroggyInitialDuration = 00:02:00` (**2:00** el primer aturdimiento).
  - `WorldBossGroggyDecreaseDuration = 00:00:15` (**-15s** por cada ciclo: `2:00 ➔ 1:45 ➔ 1:30 ➔ 1:15`).
  - `WorldBossGroggyMinimumDuration = 00:01:15` (mínimo **1:15**).
  - `WorldBossMaxShieldCrackCount = 10` (máx. 10 roturas de escudo).
- **Fatiga exacta de héroes:**
  - `WorldBossFatigueMax = 100` | `WorldBossFatigueResetDuration = 00:02:00` (**2 minutos** de recuperación).
  - `WorldBossFatigueAddSolo = 25` (**+25** por ataque solo en Estado de Defensa — 4 golpes bloquean al héroe).
  - `WorldBossFatigueAddRally = 25` (**+25** por rally — usar siempre Equipo B).
  - `WorldBossFatigueAddSoloGroggy = 12` (**+12** por ataque solo en Aturdimiento/Groggy — más de **8 golpes** antes de fatigarse).
- **Despliegue y Zona:**
  - `MaxWorldBossDedicatedSlot = 4` (máx. 4 marchas simultáneas contra Mortem).
  - `WorldBossSummonTerritoryMinDistance = 5` (margen mínimo de 5 casillas alrededor del borde).
  - `WorldBossSummonRange = 30` | `SummonMinAllyMemberCount = 10`.
