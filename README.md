# Página de abogado: CIDEM, Caracas

Web del despacho CIDEM (Centro Iberoamericano de Mediación, Negociación y Transacción de Controversias), en Caracas, Venezuela. Es un sitio estático hecho con Next.js, TypeScript y Tailwind, sin servidor ni base de datos.

## Cambiar el contenido

Todo está en `src/lib/data.ts`: datos de contacto, nombre de la abogada, servicios y preguntas frecuentes.

Los datos de contacto, el RIF y el Inpreabogado actuales son de ejemplo. Al poner los reales, cambie `ejemplo: true` por `ejemplo: false`: desaparece el aviso de muestra, el formulario abre WhatsApp y la web puede aparecer en buscadores.

## Antes de abrirla al público

- La abogada debe revisar los textos. Las áreas con `propuesta: true` no figuran en el perfil de CIDEM.
- El Código de Ética Profesional del Abogado Venezolano (art. 10) y la Ley de Abogados (art. 20) limitan la publicidad de los abogados.

## Desarrollo

Requiere Node 22.

```
npm ci
npm run dev        # http://localhost:3000
npm run typecheck
npm test
npm run build      # genera la carpeta out
npm run test:e2e   # prueba la carpeta out
```

## Publicar en GitHub Pages

En Settings, Pages, elija "GitHub Actions" como Source. Después, cada cambio en `main` publica la web.

Tipografías: Andada Pro y Archivo, con licencia abierta (carpeta `licencias`).
