# Prompts versionados

El criterio editorial lo controla un humano, no el modelo. Estos prompts son la
fuente de la voz de marca que usa el modo LLM opcional.

El motor determinístico (`src/engine/rules.ts`) corre siempre y es la verdad. El
modo LLM solo pule la redacción del campo **Impacto**, sin inventar hechos ni
cambiar severidades.

- `system.md`: instrucciones de sistema (voz, prohibiciones, estructura intocable).
- `tecnico.md`, `cmo.md`, `cfo.md`: el framing por lente.

El código en `src/engine/llm.ts` mantiene una copia inline de estos textos para
que el build estático no dependa de leer archivos en runtime. Si editás un prompt
acá, reflejá el cambio en `llm.ts` (son cortos y se revisan juntos).
