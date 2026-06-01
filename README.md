<p align="center">
  <img src="./public/nova-mark-badge.svg" width="170" alt="Nova" />
</p>

<h1 align="center">tres-lenguas</h1>

<p align="center">
  Un audit técnico. <strong>Tres lenguajes.</strong><br />
  <em>One technical audit, translated into three business languages: Tech, CMO, CFO.</em>
</p>

---

Un audit de SEO/web es siempre el mismo dato. "Render-blocking JS", "LCP 4.1s",
"contenido mixto en el checkout". Para el que toca el código eso significa algo.
Para el que cuida la marca, otra cosa. Para el que firma el presupuesto, otra.

El hecho no cambia. Cambia el **idioma** con el que se cuenta. Y ese idioma decide
si el negocio lo entiende y actúa, o lo archiva como "cosa de los técnicos".

**tres-lenguas** toma tu audit y lo traduce a tres lentes:

- **Técnico:** qué está roto, dónde, qué se hace.
- **CMO:** marca, tráfico y conversión.
- **CFO:** plata, riesgo y retorno.

Mismos hechos. Tres changelogs. Copiás, descargás, mandás.

## La tesis

Parecen tres reportes distintos. No lo son. Es **uno**, dicho en tres lenguas.
Eso es la apuesta de toda la suite: **todo es lenguaje**. Técnico, contenido y
negocio son una sola conversación. Acá lo comprobás vos mismo.

## Demo en 30 segundos

```bash
pnpm install
pnpm dev
```

Abrí `http://localhost:4321`, tocá **Cargar demo** y mirá el mismo audit en las
tres lentes. Cambiá de pestaña: el dato es el mismo, el idioma no.

Copiá una lente con **Copiar .md**, o bajá las tres con **Descargar las 3**.

## Cómo funciona

Dos modos, el primero alcanza para todo:

1. **Determinístico (default).** Una tabla de reglas versionada
   (`src/engine/rules.ts`) mapea cada tipo de hallazgo a su impacto en cada
   lente. Sin API, sin key, sin costo. El criterio editorial vive en el código,
   revisado por un humano.

2. **LLM opcional (BYO-key).** Pule la redacción con la voz de marca. La key queda
   en tu navegador y va directo a la API. El motor determinístico corre siempre
   primero: el LLM no inventa hechos, solo afina cómo suenan. Los prompts están
   versionados en [`/prompts`](./prompts).

## Tu propio audit

Pegá un JSON:

```json
[
  { "tipo": "render-blocking-js", "severidad": "alta", "hallazgo": "Scripts en el head", "url": "https://..." }
]
```

O una línea por hallazgo:

```
tipo | severidad | hallazgo | detalle | url
slow-lcp | alta | LCP de 4.1s en home | imagen hero sin prioridad | https://...
```

Severidades: `critica`, `alta`, `media`, `baja`. Los tipos conocidos viven en
`src/engine/rules.ts` (hay aliases en español y en inglés). Un tipo desconocido no
se pierde: cae a una traducción genérica por lente.

## Stack

- **Astro + TypeScript**, sitio estático. No hay servidor: el motor corre entero
  en el navegador, así que ninguna key sale de tu máquina.
- Cero dependencias de runtime más allá de Astro. El motor de traducción es TS puro.

## Estado

MVP funcional. Traduce, previsualiza, copia y descarga. Próximos pasos honestos:

- Más tipos de hallazgo en el ruleset.
- Import directo desde herramientas de audit (Lighthouse, Search Console).
- Tests del motor de traducción.

## Parte de una suite

Pieza de la apuesta **"todo es lenguaje"** de [@rodrigoscz](https://github.com/rodrigoscz).
Los repos de acá no declaran la tesis. La dejan comprobar.
