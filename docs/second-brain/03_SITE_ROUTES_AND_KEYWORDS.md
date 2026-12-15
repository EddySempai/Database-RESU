# 🗺️ Mapa de Rutas y Enlazado Inteligente de Palabras Clave

## 1. Rutas Principales de la Web (`resudb.com`)
- `/` — Landing Page por secciones con Parallax 3D multi-capa: `BootPreloader` (intro de sesión), `FacilitySectorNav` (navegación lateral por sectores 01–06), `Hero` (Text Scramble, telemetría y parallax en retícula/primer plano), `KineticMarquee`, `TaglineReveal` (revelado palabra por palabra al hacer scroll), `FeatureShowcase` (3 dioramas alternados con 3 planos de profundidad), `QuickLinks` (6 accesos afilados Umbrella con ritmo parallax), `NewsSection` y `OperativesShowcase`.
- `/noticias` — Portada del Newsletter y Notas de Parche.
- `/noticias/:id` — Lectura editorial completa (incluye **`actualizacion-herramientas-as-7d-skins-mitico`** como artículo destacado con guía de uso de todas las herramientas nuevas, **`parche-v1-12-0-wesker-ruinas-llaveros`**, `gran-actualizacion-3-fases-wiki`, `patch-1-10-1-datamine`, `tierlist-meta-pvp-pve-update`, etc.).
- `/heroes` — Base de Datos de los 34 Operativos con fondos oficiales `HeroCardBg_*.webp` (`Rare`, `Epic`, `Legend`, `Mythic`, `ArchVillain_Legend`, `ArchVillain_Mythic`), toggle `Legendario 6★` ↔ `Mítico 7★+`, stats hover Nv.100 y pestaña dedicada **Skins / Aspectos** solo para héroes con skin (`Claire` y `Ashley` activas; `Ada` marcada como *No Activada Aún*, con enlace directo `#skin`).
- `/heroes/:id` — Expediente detallado del operativo (`albert-wesker`, `agente-leon`, `ada-re4`, etc.), bustos `PortraitBust_*.webp`, habilidades Nv.1–5 con iconos oficiales de arma (`Icon_Skill_143019..21` / `243019..21`), VIP, voces, stats máximos Nv.100 directos, evolución visual reactiva a **Mítico rojo** al pasar de `6★` (7★–8★), aspectos (`HeroSkinView`) y calculadoras.
- `/llaveros` — Base de Datos de Llaveros `v1.12.0` (curva real `3,049,306 EXP` a Nv.30, `3,139,200 CP`, 12 buffs combate hasta `+12.53%`, 96 sub-stats x3.3, Recalibración `300006`/`300008` y Excel descargable).
- `/tier-list` — Tier List competitiva `v1.12.0` (Gen 6 en SS, `bsaa-chris`/`sheva` en S) y 2 Equipos Meta 5v5 interactivos.
- `/comparador` — Comparador cara a cara con análisis de Red Queen IA.
- `/herramientas` — Calculadoras Tácticas (*Puntos de Eventos AS 7 Días & SvS 5 Días de Preparación completos + Simulador de Tropas T1–T11/OCR + Asistente de CP oficial de 17 edificios y 723 investigaciones* en `EventPointsCalculator.tsx`, *Mansión P1–P10*, *Luminio con límites reales `ResearchLevelSheet` P1–P5 y dependencias parciales*, *Tesoros Míticos calibrados*, *Joyas*, *Villanos* y *Red Queen*).
- `/conversores` — Centro de Conversores Tácticos (*Intercambio de Tesoros*, *Aceleradores*, *Mochila Segura*, *Polvo/Piedras de Luminio*).
- `/guias` — Centro de Guías y Dossiers Tácticos (Spotlight con *Repeler a Mortem*, *Cumbre de Ases* y *Ruinas y Villanos Maestros*).
- `/guias/:slug` — Guías interactivas (`repeler-a-mortem`, `cumbre-de-ases`, `asalto-laboratorio-vacunas`, `defensa-de-la-alianza`, `en-busca-de-hierbas`, `protocolo-primeros-7-dias`, `optimizacion-equipamiento`, **`guia-maestra-llaveros`**, `mansion-nivel-1-a-30`, **`ruinas-y-villanos-maestros`**).

*Todas las rutas anteriores (60 URLs incluyendo los 8 artículos de noticias, 10 guías y 34 operativos) están indexadas en `public/sitemap.xml`; `ComingSoon.tsx` y `/admin/*` (`X-Robots-Tag`) emiten `noindex, nofollow` para evitar Soft 404 en Google Search Console.*

---

## 2. Diccionario de Auto-Enlazado (`src/components/SmartText.tsx`)
Cualquier mención en el cuerpo de una noticia o guía a estos términos se resalta automáticamente y enlaza a su sección:
- **Parche v1.12.0 / Parche v1.12 / v1.12.0** ➔ `/noticias/parche-v1-12-0-wesker-ruinas-llaveros`
- **Llaveros / Keyrings / Keychains / Recalibración / Herramienta para cambiar potenciadores / Cupón para cambiar el valor / Reroll de sub-stats / キーリング / キーホルダー** ➔ `/llaveros`
- **Ruinas y Villanos Maestros / Villanos Maestros / Sistema de Ruinas / Ruinas / Catalizador de Despertar / Master Villains / Awakening Catalyst** ➔ `/guias/ruinas-y-villanos-maestros`
- **Tier List / Meta PvP / Meta PvE** ➔ `/tier-list`
- **Mansión / Mansión de Luminio / Tesoros Míticos / Joyas / Luminio / Aceleradores / Calculadoras** ➔ `/herramientas`
- **Conversores / Conversores Tácticos / Tienda de Intercambio / Intercambio de Tesoros / Maletines de Recursos / Recursos Seguros** ➔ `/conversores`
- **Hoja de Ruta de Mansión / Mansión Nivel 1 a 30 / Requisitos de Mansión** ➔ `/guias/mansion-nivel-1-a-30`
- **Comparador** ➔ `/comparador`
- **Mortem / Repeler a Mortem** ➔ `/guias/repeler-a-mortem`
- **Cumbre de Ases / Ace Summit** ➔ `/guias/cumbre-de-ases`
- **Guerra de Hierbas / Herb War** ➔ `/guias/guerra-de-hierbas`
- **Nombres de Operativos (los 34 incluyendo Albert Wesker, Agente Leon S. Kennedy, Ada Wong RE4, etc.)** ➔ `/heroes/:id`

---

## 3. Estándar Visual de `/noticias`, `/noticias/:id` y Portal Táctico
- **Diseño Editorial Limpio (`Noticias.tsx` / `NoticiaDetalle.tsx`):** `max-w-4xl`/`max-w-3xl`, fondo con grid animado (`@keyframes tacticalGridDown`), etiquetas inline `SmartText` (`#ff3333`), panel Data HUD biselado (`SYS.HUD // MONITOREO ACTIVO`) y barra de progreso en `Navbar.tsx` (`bottom-0`).
- **Motion System (`MotionPrimitives.tsx`, `MotionContext.tsx` & `PageTransition.tsx`):** `MotionContext` controla `reducedMotion={animationsEnabled ? 'never' : 'always'}` (funciona en cualquier PC sin WebGPU ni bloqueo por `prefers-reduced-motion` del SO) con botón toggle de Modo Rendimiento en `Navbar.tsx`, indicadores `layoutId` compartidos, transición de compuertas blindadas de Umbrella (`0.38s` salida / `0.46s` entrada) y primitivos GPU-only (`AnimatedNumber`, `TacticalReveal`, `SpotlightCard`, `AnimatedProgressBar`, `PulseBeacon`) aplicados en todas las rutas públicas y en `/admin`.
- **Regla Permanente de UI (Sin IDs Internos):** Prohibido mostrar IDs internos de ítems/iconos/héroes (`7304`, `7203`, `7501`–`7506`, `300006`, `300008`, `106301`–`106303`) en cualquier texto visible de la interfaz, guías, noticias o traducciones (solo permitidos en comentarios de código y `docs/second-brain/*.md`).
- **Optimización de Base de Datos (`src/lib/adminCache.ts`):** Caché en memoria con TTL y deduplicación en vuelo para `useNews` (3 min) y paneles de `/admin` (90s); `AdminAuthContext` solo consulta Supabase en rutas `/admin/*`; `ActivityPanel` unificado de 8 queries secuenciales a 3 paralelas con ventana acotada de 30 días y batch `upsert`; `AnalyticsPanel` con filtro selectivo de `guild_settings` en `Promise.all`.
- **Infraestructura Vercel (`vercel.json`, `vite.config.ts`, `App.tsx`):** Cabeceras HTTP de seguridad (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), caché inmutable (`1 año`) para `/assets/*` y caché CDN (`30 días + stale-while-revalidate`) para todos los assets estáticos `.webp`/`.mp3`/`.mp4`, redirección directa `database-resu.vercel.app → www.resudb.com`, `@vercel/speed-insights` activo, lazy-loading por pestaña en `Calculadoras.tsx` y `Noticias`/`NoticiaDetalle`, y vendor splitting (`react-vendor`, `motion-vendor`, `i18n-vendor`).

---

## Ampliación Fase 2 (Rutas, Módulos y Palabras Clave `SmartText.tsx`)
- **Parámetro Deep-Link `/herramientas?tab=villains`:** Abre directamente la **Calculadora de Villanos y Despertar (`VillainsCalculator.tsx`)** dentro de `/herramientas`. También integra `ResearchTreesExplorer` (`723` investigaciones) dentro de la pestaña Luminio, **CP Ganado (`LuminioTree.tsx`)** y **Explorador de 25 Edificios + Rare Earth + desglose `.1–.5` (`MansionCalculator.tsx`)**.
- **`/conversores` (`Conversores.tsx`):** Incorporada la pestaña **`jewels_files` (`Joyas & Archivos Míticos`)** (`2:1 / 40:1 / 50:1`) y presets rápidos **`×1 / ×3 / ×6`** en Tesoros (`×18` en Joyas).
- **`/llaveros` (`Llaveros.tsx`):** Ampliado a **`110` sub-estadísticas (`550` registros)** incluyendo la categoría filtrable **`economy` (`Economía y Base`)** con renderizado entero (`flat`) vs porcentual (`%`).
- **`/guias/cumbre-de-ases` (`GuiaDetalle.tsx`):** Incorporado **`AllianceBondChecklist.tsx`** con `146` misiones y persistencia local.
- **Nuevos términos auto-enlazados en `src/components/SmartText.tsx` (`KEYWORD_RULES`):**
  - `/heroes`: `aspectos de héroe`, `monedas de aspecto`, `hero skins`, `archivos míticos`, `8 estrellas`, `nivel 100` (`nv. 100`/`lv. 100`), `pasiva mítica`, `rango 40`, `equipamiento mítico`, `kits míticos`, `nivel 200` (`nv. 200`/`lv. 200`).
  - `/herramientas?tab=villains`: `calculadora de villanos`, `simulador de despertar`, `drug i`, `drug ii`, `drug iii`.
  - `/herramientas`: `árboles de investigación`, `investigaciones base`, `research trees`, `rare earth`, `tierra rara`, `cp de luminio`, `25 edificios`.
  - `/conversores`: `intercambio de joyas`, `intercambio de archivos`, `jewel exchange`, `mythic file exchange`, `conversor de joyas`.
  - `/guias/cumbre-de-ases`: `alliance bond`, `vínculo de alianza`, `misiones de alianza`.
