# Sudestada Pinamar

Sitio web de la Escuela de Surf Sudestada, en Pinamar. Está construido con Next.js y se publica como archivos estáticos para poder servirlo desde un servidor web como Nginx, sin un proceso Node activo en producción.

## Requisitos

- Node.js 20.9 o posterior
- npm

## Desarrollo local

```bash
npm ci
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Generar el sitio estático

```bash
npm ci
npm run build
```

Next.js genera el sitio completo en `out/`. Para revisar el resultado, serví esa carpeta con un servidor estático que respete los directorios con `index.html`; por ejemplo, la ruta `/clases/surf/` corresponde a `out/clases/surf/index.html`.

El sitio no procesa formularios ni almacena datos. Las consultas y reservas se hacen directamente por WhatsApp o Instagram.

## Publicación

La carpeta `out/` es el artefacto que se podrá copiar al directorio web de la VPS cuando se apruebe la migración. Este repositorio no modifica DNS, Vercel, Nginx ni la VPS. Antes de una publicación real hay que revisar el inventario DNS vigente, preparar el sitio en un host de prueba y acordar el cambio de tráfico con la titular del dominio.
