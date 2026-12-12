# Regla Permanente de UI: Prohibido Mostrar IDs Internos del Juego

- **NUNCA mostrar IDs numéricos internos de ítems, iconos o tablas del cliente** (ej. `ID 7304`, `Item 7203`, `44001`, `7501`–`7506`, `300006`, `300008`) en textos visibles de la web: componentes React, etiquetas, badges, `alt`, traducciones (`i18n`), guías o noticias.
- Usar siempre el nombre oficial limpio del objeto (ej. *Kit de Equipamiento Mítico*, *Archivo de Héroe Mítico*, *Catalizador de Despertar Avanzado*).
- Los IDs internos solo pueden usarse en comentarios de código o documentación interna (`docs/second-brain/*.md`).
