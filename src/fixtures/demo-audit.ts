import type { AuditFinding } from '../engine/types';

// A realistic small audit for an e-commerce home + product pages.
// Used by the "Cargar demo" button so the thesis is provable without typing.
export const DEMO_AUDIT: AuditFinding[] = [
  {
    tipo: 'no-https',
    severidad: 'critica',
    hallazgo: 'El checkout carga un script de pago por HTTP',
    detalle: 'El navegador marca contenido mixto en /checkout y bloquea el iframe de la pasarela.',
    url: 'https://tienda.example/checkout',
  },
  {
    tipo: 'render-blocking-js',
    severidad: 'alta',
    hallazgo: 'Tres librerías de terceros en el head bloquean el render',
    detalle: 'Chat, analytics y un slider suman 480ms antes del primer pintado.',
    url: 'https://tienda.example/',
  },
  {
    tipo: 'slow-lcp',
    severidad: 'alta',
    hallazgo: 'LCP de 4.1s en home, umbral es 2.5s',
    detalle: 'La imagen hero pesa 1.8MB y no tiene prioridad de carga.',
    url: 'https://tienda.example/',
  },
  {
    tipo: 'missing-structured-data',
    severidad: 'media',
    hallazgo: 'Las fichas de producto no exponen schema Product',
    detalle: 'Sin precio, stock ni rating en los resultados de búsqueda.',
    url: 'https://tienda.example/producto/zapatilla-trail',
  },
  {
    tipo: 'broken-links',
    severidad: 'media',
    hallazgo: '14 enlaces internos devuelven 404',
    detalle: 'Mayormente productos descontinuados sin redirect desde el menú de categorías.',
  },
  {
    tipo: 'missing-meta-description',
    severidad: 'baja',
    hallazgo: '38 páginas de categoría sin meta description',
    detalle: 'Google arma el snippet con el primer párrafo, casi siempre boilerplate.',
  },
  {
    tipo: 'unoptimized-images',
    severidad: 'baja',
    hallazgo: 'Catálogo sirve JPG sin WebP ni lazy load',
    detalle: 'La página de categoría carga 22 imágenes a tamaño completo de una.',
    url: 'https://tienda.example/categoria/calzado',
  },
];

// Same audit as pipe-format text, for the "ver formato texto" example.
export const DEMO_AUDIT_TEXT = `# tipo | severidad | hallazgo | detalle | url
no-https | critica | El checkout carga un script de pago por HTTP | Contenido mixto en /checkout bloquea la pasarela | https://tienda.example/checkout
render-blocking-js | alta | Tres librerías de terceros en el head bloquean el render | Chat, analytics y slider suman 480ms | https://tienda.example/
slow-lcp | alta | LCP de 4.1s en home, umbral es 2.5s | Imagen hero de 1.8MB sin prioridad | https://tienda.example/
missing-structured-data | media | Fichas de producto sin schema Product | Sin precio ni stock en resultados | https://tienda.example/producto/zapatilla-trail
broken-links | media | 14 enlaces internos devuelven 404 | Productos descontinuados sin redirect |
missing-meta-description | baja | 38 categorías sin meta description | Snippet armado con boilerplate |
unoptimized-images | baja | Catálogo en JPG sin WebP ni lazy load | 22 imágenes a tamaño completo de una | https://tienda.example/categoria/calzado`;
