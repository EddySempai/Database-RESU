# 🩸 Guía Maestra: Repeler a Mortem (Remodelación v1.13.1) — Cómo Maximizar Daño y Tiempos

> **Base de datos verificada:** Extracción directa de las tablas del juego (`EventWorldBossInfoSheet`, `EventWorldBossDefenseGaugeSheet`, `EventWorldBossDefenseCrackSheet`, `EventWorldBossGroggySheet`, `EventWorldBossBuffSheet`, `EventWorldBossDamageGradeSheet` y reglas oficiales `v1.13.1`).

---

## 1. Qué Cambió en la Remodelación (Resumen Ejecutivo)

La remodelación de **Repeler a Mortem** elimina el "golpear sin parar con todo desde el minuto 0" y lo convierte en un **bucle táctico de 2 fases** donde **el timing, la gestión de fatiga y la coordinación de rallies multiplican tu daño hasta ×4.5**:

1. **Tope Real de Marchas (4 de 6) y Evento Exclusivo del Clan:** Es un evento cerrado de tu alianza (nadie externo puede interferir; solo evita activarlo al mismo tiempo que otro evento). Aunque tengas **6 marchas totales**, contra Mortem **solo puedes enviar un máximo de 4 marchas a la vez** (las otras 2 quedan libres para otras misiones).
2. **Bucle de 2 Estados (`Defensa` ⇄ `Aturdimiento / Groggy`) y Duración Exacta (`EventWorldBossCommonSheet`):**
   - En **Estado de Defensa**, tu daño está **penalizado al 50% (`0.5×`)** en ataque individual y al **20% (`0.2×`)** en rally. **Los ataques individuales NO bajan la barra de defensa.**
   - Cuando la barra de defensa llega a `0` (**Colapso de Defensa**, máx. `10` roturas), Mortem entra en **Estado de Aturdimiento (Groggy)** — empieza durando **`2:00` (120s)** y baja **`-15s`** por cada derribo (`2:00 ➔ 1:45 ➔ 1:30 ➔ mínimo 1:15`) —, tu daño se **TRIPLICA** (`1.5×` individual / `0.6×` rally) y revela un **Tipo de Tropa Vulnerable** (**Defensor**, **Atacante** o **Ranger**) con un bono adicional de **`×1.5` (`+50%`)**.
3. **Cero Estamina + Sistema de Fatiga Exacto (`EventWorldBossCommonSheet`):** Atacar a Mortem **NO gasta estamina (0 energía)**. Tope de fatiga **`100`** ➔ recuperación exacta de **`2:00` minutos**:
   - **Ataque individual en Escudo:** **`+25` fatiga** (4 golpes bloquean al héroe).
   - **Concentración (Rally):** **`+25` fatiga** (usar siempre Equipo B).
   - **Ataque individual en Groggy:** **`+12` fatiga** (¡la mitad! Permite **8 golpes** antes de fatigarse).
   - **Regla clave:** la fatiga se suma al aplicarse el resultado del combate, *NO* durante la espera del rally.
4. **Duración, Invocación y Zona Prohibida (`5` casillas de margen / cuadro ~8×8):**
   - Preparación de invocación **`3:00`**, seguido de exactamente **`30:00` minutos** de combate.
   - Mortem exige un margen mínimo de **`5` casillas** alrededor (`WorldBossSummonTerritoryMinDistance = 5`), formando el cuadro prohibido donde nadie puede teletransportarse (viaje mínimo pegado al borde: **~24–25 segundos**). El R4/R5 debe invocarlo en un claro despejado (sin torres, laboratorios, nodos, minas de alianza ni zombis/B.O.W.).
5. **Coste Real de Hospital y Curación en Lotes Gratis:**
   - **Ataque Individual:** **`36.8%`** de heridos graves (pegar en escudo mete 2–3h de curación / ~5,000 tropas).
   - **Ataque de Concentración (Rally):** **`2.0%`** de heridos graves (**18× menos hospital**).
   - **Curación sin aceleradores:** cura en **lotes de ~1 hora** pidiendo ayuda de alianza (~10–15 ayudas recortan ~4 min c/u y sale casi instantáneo). Ritmo continuo: *mandas rally/marcha ➔ curas lote con ayudas ➔ vuelves a mandar*.
5. **Recompensas Compartidas de Alianza:** Al cerrar el evento, todos los miembros que hayan atacado al menos **1 vez** reciben el **rango más alto de daño acumulado de la alianza** (Grados 1 a 30, desde `500K` hasta `60B`). Además, en **Preparación Previa**, cada punto reclamado te da **1 Moneda de Alianza** incluso después de maximizar el buff a Nivel 10.

---

## 2. Tabla de Multiplicadores Reales (Por Qué el Timing Lo Es Todo)

| Fase de Mortem | Tipo de Ataque | Multiplicador de Daño | ¿Reduce Barra de Defensa? | Heridos Graves | Uso Óptimo |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Estado de Defensa** | Individual (Solo) | **`0.5×`** | **NO (0)** | **36.8%** | **PROHIBIDO** (quema fatiga, estamina y hospital por daño mínimo) |
| **Estado de Defensa** | Concentración (Rally) | `0.2×` | **SÍ (`-8` a `-22`, hasta `-44` con Grieta)** | **2.0%** | **PRIORIDAD #1** para romper el escudo rápido |
| **Aturdimiento (Groggy)** | Individual (tropa normal) | **`1.5×`** *(3× vs Defensa)* | — | 36.8% | Bueno para rellenar ranuras 2–4 |
| **Aturdimiento (Groggy)** | **Individual + Tropa Vulnerable** | **`2.25×`** *(4.5× vs Defensa)* | — | 36.8% | **MÁXIMO DAÑO DEL JUEGO** (A-Team + Buffs activos) |
| **Aturdimiento (Groggy)** | **Rally + Tropa Vulnerable** | **`0.9×`** *(4.5× vs Rally Defensa)* | — | **2.0%** | Ideal para cuentas que cuidan hospital o ranura sobrante |

> **Conclusión matemática:** Un solo golpe individual de tu **A-Team** en **Groggy con tropa vulnerable (`2.25×`)** equivale a **4.5 ataques** hechos en Estado de Defensa (`0.5×`), consumiendo **4.5 veces menos fatiga (`~12 pts/golpe`) y menos hospital** (sin gastar estamina).

---

## 3. Mecánica de Rotura de Defensa y "Ataque Concentrado" (Grieta)

- **Barra de Defensa inicial:** **`180` puntos**.
- **Escalado por ciclo:** Cada vez que Mortem se recupera del aturdimiento, su barra de defensa aumenta **`+15%`** (`180` → `207` → `238` → `274` → `315`...).
- **Reducción de barra por Rally según potencia del ataque conjunto:**

| Nivel de Daño del Rally (vs Umbral) | Reducción Base de Barra | Con Grieta de Defensa ("Ataque Concentrado") |
| :--- | :---: | :---: |
| Tramo 1 (`< 1.0×`) | `-8` | `-16` |
| Tramo 2 (`1.0× – 2.0×`) | `-15` | `-30` |
| Tramo 3 (`2.0× – 3.0×`) | `-20` | `-40` |
| **Tramo 4 (`≥ 3.0×`)** | **`-22`** | **`-44`** |

- **Grieta de Defensa (*Ataque Concentrado*):** En cada barra existen **3 a 4 puntos ocultos** distribuidos entre el `8%` y el `85%` de la barra (separados al menos `45` puntos entre sí). Cuando un rally cruza uno de esos puntos, activa un efecto visual especial y **duplica (`+100%`) la reducción de barra**.
- **Truco de Alianza para romper en tiempo récord (Experiencia Real In-Game):**
  - La rally tiene un temporizador de **5 minutos**, **PERO en cuanto se llena la capacidad total de tropas (ej. 1M–1.2M) Y llegan físicamente a la base del líder todas las marchas que se unieron**, la rally sale de inmediato sin esperar los 5 minutos.
  - Si un miembro lejos del líder se une a la rally, **todo el grupo queda retenido esperando a que esa marcha llegue a la casa del líder** antes de poder salir. Por eso la alianza debe posicionarse en colmena **pegada a los líderes de rally más poderosos** (y estos pegados a Mortem).
  - El tope de participantes por rally es de **15 personas**. Para llenar una rally de **~1,200,000 tropas**, bastan **6 a 8 jugadores de nivel alto** enviando **~140,000 tropas** cada uno (o menos si activan el buff de capacidad `+10%`/`+25%` que sube de `~140K` a `~170K`).
  - **Tiempo mínimo de viaje:** estando teletransportado pegado a Mortem, el mínimo real de ida y vuelta ronda los **24–25 segundos**.

---

## 4. Preparación Previa: Buff de Alianza (Hasta ×9.5 de Daño)

Nunca subestimes la fase de **Preparación Previa**: subir el Buff de Alianza de Nivel 5 a Nivel 10 casi **cuadriplica el daño de toda la alianza** sin gastar una sola tropa.

| Nivel de Buff | Puntos de Alianza Requeridos | Multiplicador Total | Bono de Daño |
| :---: | :---: | :---: | :---: |
| Nv. 1 | `0` | `1.10×` | `+10%` |
| Nv. 2 | `500` | `1.25×` | `+25%` |
| Nv. 3 | `1,500` | `1.50×` | `+50%` |
| Nv. 4 | `3,000` | `1.90×` | `+90%` |
| Nv. 5 | `6,000` | `2.50×` | `+150%` |
| Nv. 6 | `12,000` | `3.50×` | `+250%` |
| Nv. 7 | `30,000` | `4.70×` | `+370%` |
| Nv. 8 | `60,000` | `6.00×` | `+500%` |
| Nv. 9 | `100,000` | `7.50×` | `+650%` |
| **Nv. 10 (Máx.)** | **`160,000`** | **`9.50×`** | **`+850%`** |

> **Tip R4/R5:** Recordad a todos reclamar las misiones antes de que cierre la preparación previa — incluso tras alcanzar `160,000` puntos, cada punto sigue otorgando **1 Moneda de Alianza** gratis.

### 4.1 Misiones Exactas de Preparación Previa (Día 1 y Día 2 — 98 pasos en total)

La Preparación Previa dura **2 días** con **las mismas 7 categorías cada día** (las metas se reinician del Día 1 al Día 2). Todas las misiones F2P tienen **8 pasos** que otorgan exactamente **`50 + 60 + 70 + 80 + 100 + 120 + 160 + 200 = 840 puntos`** por categoría al día:

| Categoría de Misión (Se repite Día 1 y Día 2) | Paso 1 (`+50`) | Paso 2 (`+60`) | Paso 3 (`+70`) | Paso 4 (`+80`) | Paso 5 (`+100`) | Paso 6 (`+120`) | Paso 7 (`+160`) | Paso 8 (`+200`) | Total / Día | Total 2 Días |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Eliminar Infectados y Mutantes** *(Prioridad F2P #1)* | `3` | `7` | `12` | `20` | `30` | `40` | `50` | `60` | `840` | **`1,680`** |
| **Atacar Armas Biológicas B.O.W. (Rallies)** *(Prioridad F2P #2)* | `3` | `6` | `10` | `15` | `21` | `28` | `35` | `42` | `840` | **`1,680`** |
| **Recolectar Recursos** *(Prioridad F2P #3)* | `200K` | `500K` | `1M` | `3M` | `5M` | `10M` | `20M` | `40M` | `840` | **`1,680`** |
| **Usar Aceleradores (minutos)** | `100m` | `300m` | `500m` | `1,000m` | `2,500m` | `4,500m` | `5,500m` | `9,000m` *(150h)* | `840` | **`1,680`** |
| **Reclutamiento Épico de Héroe (tiradas)** | `2` | `5` | `10` | `15` | `25` | `40` | `60` | `100` | `840` | **`1,680`** |
| **Usar Gemas** | `1,000` | `5,000` | `10,000` | `30,000` | `50,000` | `75,000` | `100,000` | `150,000` | `840` | **`1,680`** |
| **Paquete de Estrategia de Mortem** *(Opcional, pago)* | `1 compra` (`+20,000`) | — | — | — | — | — | — | — | `20,000` | **`40,000`** |

#### Regla Crítica de Reinicio a 0 y Economía Real de Energía Diaria
- **Cada paso se reinicia a `0` al completarlo** (los requisitos se **suman** entre sí, NO es solo el último valor):
  - **Recolectar Recursos (`0` energía):** `200K + 500K + 1M + 3M + 5M + 10M + 20M + 40M` = **`79.7M` acumulados al día** (`840 pts`). Única misión 100% gratis sin límite de energía.
  - **Eliminar Infectados (`10` energía c/u):** `3 + 7 + 12 + 20 + 30 + 40 + 50 + 60` = **`222` infectados al día** = **`2,220` energía**.
  - **Atacar B.O.W. (`25` energía solo el líder / `0` al unirte):** `3 + 6 + 10 + 15 + 21 + 28 + 35 + 42` = **`160` B.O.W. al día**. ¡Unirse a las rallies de B.O.W. de otros miembros de tu alianza cuenta para tu misión sin gastar tú los `25⚡`, por lo que los `160` B.O.W. se completan en equipo!
- **Economía oficial de Energía diaria:**
  - **Botes gratuitos diarios:** `120` al reinicio + `120` a mitad del día = **`240⚡`**.
  - **Libro de Supervivencia (cada ~20–22h):** **`+50⚡`** (total fijo = **`290⚡/día`**).
  - **Regeneración pasiva:** `1⚡` cada `5 min` (`+288⚡/día`), **se detiene si tu barra llega o supera `240⚡`** (aunque puedes acumular latas por encima de 240, pierdes la regen pasiva).
  - **Conclusión:** Con `290⚡` fijos haces `29` infectados (Pasos 1–3 = `22`) o `11` B.O.W. (Pasos 1–2 = `9`). Cerrar `8/8` de Infectados (`2,220⚡`) o B.O.W. (`4,000⚡`) exige latas guardadas. Infectados rinde casi el doble de puntos por energía que B.O.W.
- **Impacto del Paquete de Estrategia:** Cada compra aporta **`20,000 pts`**. Con 8 compras repartidas entre la alianza se alcanza el Nivel 10 (`160,000 pts`) de inmediato.

---

## 5. Presets de Tropas y La Trampa del "100% Tropa Vulnerable"

Las propias reglas internas del juego advierten un error muy común:
> *"Si solo incluyes tropas del tipo vulnerable, el daño podría disminuir, así que debes combinarlas con otros tipos de tropa en una proporción adecuada."*

Esto ocurre porque sin línea frontal (Defensores) o sin sinergia de los 3 tipos de tropa en combate, tus tropas DPS caen antes en los turnos de intercambio o pierden activaciones de habilidades de campo por tipo de tropa.

### Guarda estos 3 Presets ANTES de que empiece el combate

| Debilidad Revelada en Groggy | Ratio Recomendado (Defensor / Atacante / Ranger) | Prioridad de Héroes en la Marcha |
| :--- | :---: | :--- |
| **Vulnerable a Atacante** | **`15%` Def / `70%` Atq / `15%` Ran** | **HUNK** + **Agente Leon** / **Claire** / **BSAA Chris** |
| **Vulnerable a Ranger** | **`15%` Def / `15%` Atq / `70%` Ran** | **Ada Wong (RE4)** + **Excella** / **Ashley** / **Jill** |
| **Vulnerable a Defensor** | **`60%` Def / `20%` Atq / `20%` Ran** | **Albert Wesker** + **Leon** / **Carlos** / **Cazador** |
| **Fase Defensa (Rallies)** | **`20%` Def / `40%` Atq / `40%` Ran** *(solo tus tiers más altos)* | **Equipo B / Secundarios** (reserva tu Equipo A sin fatiga) |

> **Regla de Tiers:** Usa siempre tus **tropas de Tier más alto** (T10/T11). Mezclar T8/T9 de relleno baja la eficiencia del daño por ranura y satura tu hospital innecesariamente.

---

## 6. Stacking Completo de Buffs (Activar 5 Minutos Antes)

Todos estos bonos se acumulan sobre el multiplicador de alianza y de Groggy:

1. **Habilidades Activas de Villanos (Duración `2 horas` / Enfriamiento `20 horas`) — ¡ACTIVAR LAS 4 ANTES DE EMPEZAR!:**
   - **HUNK — *Halcón Nocturno*:** hasta **`+10.0%` Ataque de unidades** (2h).
   - **Albert Wesker — *Jaque mate*:** hasta **`+15,000` Capacidad de unidades desplegadas** (2h) — más tropas por marcha = más daño base en cada golpe.
   - **Excella Gionne — *Mando de la reina*:** hasta **`+30.0%` Velocidad de despliegue** y **`-5.0%` Penetración enemiga** (2h) — **CRÍTICO PARA TIEMPOS:** acorta ida y vuelta para meter **1 o 2 golpes extra por cada ventana de Groggy**.
   - **Jack Krauser — *Poder del cuerpo sagrado*:** hasta **`+7.0%` Salud de unidades** (2h) — mantiene vivas tus tropas DPS más rondas.
2. **Llaveros (Maletín Attaché — 3 Slots):**
   - **Slot 1 (Obligatorio `v1.13.1`):** **Llavero de Estuche de Umbrella** — hasta **`+90.35%` Ataque de Todas las Tropas en Repeler a Mortem** en Legendario.
   - **Slots 2 y 3:** Llaveros con mayor **Ataque / Penetración** de tu tropa principal (o daño a enemigos).
3. **Buffs de Ciudad / Alianza / VIP / Títulos:**
   - Activa **+Ataque de Tropas** (10% / 20%) y **+Capacidad de Despliegue** (25% / 50%) en inventario.
   - Si tu servidor tiene **Título de Gobernador / Ministro de Guerra** (+ATK / +Velocidad de marcha), rótalo durante la ventana de combate.
   - **Teletransporte pegado a Mortem:** cada segundo ahorrado de ida y vuelta equivale a **más ataques dentro de la misma ventana de Groggy**.

---

## 7. Protocolo de Tiempos y Rotación de Fatiga (Minuto a Minuto)

### Antes de invocar (T - 10 min)
- Todos los jugadores activos se **teletransportan en anillo pegado a Mortem** (primero los 2 líderes de rally más cercanos para minimizar tiempo de viaje).
- Configura tus **4 presets de formación**: 1 para Rally de Defensa (Equipo B) y 3 para Groggy (Atacante, Ranger, Defensor con tu Equipo A).
- Activa tus **4 Habilidades Activas de Villanos**, buff de **Ataque**, buff de **Capacidad de Despliegue** y equipa el **Llavero de Estuche de Umbrella**.

### Fase 1: Estado de Defensa (Romper el escudo lo más rápido posible)
- **NO lances ataques individuales.** Guardan `0` progreso de escudo, solo hacen `0.5×` de daño y fatigan a tus mejores héroes.
- **Líder de Rally designado** lanza Rally de **1 minuto** en bucle sin pausa.
- **Resto de la alianza:** se une al rally con **Equipo B (héroes secundarios)** y tropas de máximo tier para acumular **Ranking de Contribución en Concentración** y bajar `-22` (o `-44` en Grieta) por golpe con solo `2%` de heridos.
- **Truco de pre-salida (Pre-March Timing):** Cuando la barra de defensa baje por debajo de **`20–25 puntos`** y el último rally ya esté caminando hacia Mortem, ten lista tu pantalla de **Ataque Individual** con tu **Equipo A**; en cuanto salte el aviso del tipo vulnerable en Groggy, elige el preset correcto y dispara de inmediato.

### Fase 2: Colapso de Defensa → Estado de Aturdimiento (Groggy)
- **Mira el icono de debilidad al instante** (Defensor / Atacante / Ranger).
- **Lanza tu Equipo A (Preset de la debilidad) en Ataque Individual** inmediatamente (`2.25×` de daño).
- **Aprovecha las 4 Ranuras Exclusivas:**
  - *Nota de restricción:* un mismo héroe no puede estar en 2 marchas a la vez hasta que regrese.
  - **Ranura 1 (A-Team):** tu mejor trío con el preset de la debilidad haciendo viajes continuos de ida y vuelta (acelerados por el `+30%` de Excella + estar pegado a Mortem).
  - **Ranuras 2 y 3 (B-Team y C-Team):** marchas secundarias con el preset de la debilidad para sumar daño continuo sin dejar huecos.
  - **Ranura 4:** reserva para unirte al Rally de Groggy (`0.9×` con `2%` de heridos) o lanzar una cuarta marcha individual si tu hospital aguanta.
- **Cura en micro-lotes con ayuda de alianza** entre ciclos (o usa curación rápida solo si tu hospital se acerca al límite; nunca dejes que se llene el hospital porque pierdes tropas definitivamente).
- **Cuando termina Groggy:** **DETÉN** los ataques individuales de inmediato (si una marcha tuya ya salió y llega cuando Mortem recuperó defensa, solo harás `0.5×` y sumarás fatiga inútil). Vuelve a Fase 1 (Rally con Equipo B) mientras tus héroes del Equipo A descansan si acumularon fatiga.

---

## 8. Referencia Rápida de Umbrales de Daño de Alianza (Grados 1–30)

| Grado | Daño Acumulado de Alianza | Grado | Daño Acumulado de Alianza | Grado | Daño Acumulado de Alianza |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | `500,000` | **11** | `1,800,000,000` (1.8B) | **21** | `19,500,000,000` (19.5B) |
| **2** | `5,000,000` (5M) | **12** | `2,400,000,000` (2.4B) | **22** | `24,000,000,000` (24B) |
| **3** | `20,000,000` (20M) | **13** | `3,100,000,000` (3.1B) | **23** | `27,000,000,000` (27B) |
| **4** | `50,000,000` (50M) | **14** | `4,000,000,000` (4.0B) | **24** | `30,000,000,000` (30B) |
| **5** | `100,000,000` (100M) | **15** | `5,000,000,000` (5.0B) | **25** | `35,000,000,000` (35B) |
| **6** | `200,000,000` (200M) | **16** | `6,000,000,000` (6.0B) | **26** | `40,000,000,000` (40B) |
| **7** | `300,000,000` (300M) | **17** | `8,000,000,000` (8.0B) | **27** | `45,000,000,000` (45B) |
| **8** | `500,000,000` (500M) | **18** | `10,000,000,000` (10B) | **28** | `50,000,000,000` (50B) |
| **9** | `800,000,000` (800M) | **19** | `13,000,000,000` (13B) | **29** | `55,000,000,000` (55B) |
| **10** | `1,250,000,000` (1.25B) | **20** | `16,500,000,000` (16.5B) | **30** | `60,000,000,000` (60B) |

---

## 9. Errores Más Caros que Debes Evitar

1. **Atacar en individual durante Estado de Defensa:** Haces `0.5×`, bajas `0` de escudo, gastas `30` de estamina, generas `36.8%` de heridos graves y fatigas a tus mejores héroes antes de Groggy.
2. **Mandar 100% de un solo tipo de tropa en Groggy:** Penaliza el daño real; usa siempre **`70/15/15`** (Atacante o Ranger) o **`60/20/20`** (Defensor).
3. **Dejar que cualquiera lance Rally:** Como solo existe **1 rally simultáneo**, un rally débil o lejano frena a toda la alianza y desperdicia ventanas de Groggy.
4. **Olvidar el Buff de Velocidad de Excella (`+30%`) y el Teletransporte cercano:** En una ventana cronometrada de Groggy, reducir el viaje de 25s a 8s significa **duplicar la cantidad de golpes de tu A-Team**.
5. **Salirte de la alianza antes del cierre:** Pierdes las recompensas de ranking y de daño acumulado de alianza aunque hayas participado.
