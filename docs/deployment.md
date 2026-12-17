# Publicación, seguridad y rendimiento

Storybook se publica como archivos estáticos en [avila.maxavend.com](https://avila.maxavend.com), mediante Cloudflare Workers Static Assets.

## Publicar

```bash
npm ci
npm run check
npm run deploy -- --profile maxavend-domain
```

`build-storybook` compila y ejecuta `prepare-storybook-deploy.mjs` y `check-deploy.mjs`. Cada compilación genera `_headers` con hashes SHA-256 de los scripts inline reales de Storybook; no se reutilizan hashes de una compilación anterior. Las verificaciones rechazan scripts inline sin autorizar, `unsafe-inline` / `unsafe-eval` en `script-src`, fuentes externas y un arranque del iframe que supere 400 KiB gzip en sus modulepreloads.

## Seguridad

- HTTP redirige con 301 a HTTPS para **avila.maxavend.com**, preservando ruta y query. La regla de Cloudflare `avila_storybook_https` vive en la fase `http_request_dynamic_redirect`; no modifica otros hosts. Ruleset: `d369eeef54fb4530a18c7be518ee2cdb`; regla: `6a805b27c3634e4db5c8b653bb6a7833`.
- HSTS de un año se limita al host; no incluye `includeSubDomains` ni inscripción en preload.
- CSP restringe scripts al propio sitio y a los hashes generados. Permite estilos inline por compatibilidad con Storybook y Emotion. Figma conserva sus orígenes explícitos de iframe. Las imágenes admiten HTTPS, datos y blobs para los ejemplos documentados.
- `nosniff`, `SAMEORIGIN`, política de referer y permisos restrictivos se aplican a los archivos publicados.
- No hay backend de autenticación, base de datos ni credenciales de Cloudflare dentro del sitio. Los ejemplos de login son demostraciones públicas.
- `npm audit` comprueba vulnerabilidades conocidas; no equivale a una auditoría de penetración ni garantiza ausencia de vulnerabilidades futuras.

## Carga y caché

Los bundles con hash de `/assets/` usan `max-age=31536000, immutable`. HTML e índices conservan revalidación, para descubrir los nuevos bundles tras publicar. Las fuentes WOFF2 tienen una semana de caché; sus originales TTF siguen en el repositorio, pero se retiran del despliegue. Poppins y Nunito se sirven localmente, con sus licencias. La fuente Poppins regular se precarga.

El renderer de documentación y el resaltado de código se cargan bajo demanda mediante React.lazy/Suspense. Los controles y la documentación siguen disponibles. Se conserva el addon de accesibilidad.

Comparación de las compilaciones del 27 de octubre de 2026:

| Recurso | Antes | Después |
| --- | --- | --- |
| Scripts precargados por el iframe | 16 | 6 |
| Suma gzip estimada de esos scripts | 596 KiB | 334 KiB |
| Cuatro pesos de Poppins | 620 940 bytes TTF | 199 568 bytes WOFF2 |

Son medidas del build, no una puntuación Lighthouse ni la transferencia completa de una visita. El gestor de Storybook, CSS, fuentes, rutas consultadas y estado de caché también intervienen.

## Shader

El shader mantiene la silueta, los colores y el movimiento de Ávila. No provoca renders React por fotograma. Renderiza a la densidad nativa, con un máximo de 3840 × 2160 píxeles y DPR 2, y limita el trabajo a unos 60 fps en pantallas de alta frecuencia. Si la media de callbacks supera 22 ms durante dos segundos, reduce la resolución progresivamente hasta la mitad de la escala original. No se garantiza 60 fps ni resolución 4K constante en todos los dispositivos.

Se pausa fuera de pantalla y con la pestaña oculta; respeta movimiento reducido, conserva fallback SVG y libera recursos al desmontar. Las pruebas cubren el límite de resolución, adaptación, pausas y pérdida/restauración del contexto WebGL.
