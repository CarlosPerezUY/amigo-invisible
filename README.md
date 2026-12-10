# Archivo de diciembre — calendario de amigo invisible

## Arrancar en local

Requiere Node.js 22. No hay dependencias externas.

```bash
npm run dev
```

Abrir http://localhost:3000. Para ejecutar las pruebas, `npm test`.

## Fechas

Por defecto: pistas diarias del 10 al 17 de diciembre de 2026; expediente desde el 18 de diciembre a las 00:00 de Uruguay. Configurar `FINAL_DATE` (AAAA-MM-DD) en las variables de entorno de Vercel antes de desplegar. La primera pista se publica el 10 de diciembre por defecto. Para otra fecha de inicio, configurar `START_DATE`. Hay 16 pistas únicas; se selecciona una muestra progresiva según la cantidad de días (1 a 16). Los textos están en `lib/calendar.js`.

## Publicar en Vercel

Desde esta carpeta, `npx vercel` para crear y probar un proyecto nuevo. Preset Other, output directory `public` (ya definido en vercel.json), sin build. Configurar las fechas si corresponde. Luego `npx vercel --prod`. Compartir la URL de producción, comprobando que se pueda abrir sin sesión. Usar un nombre de proyecto neutro. Mantener el repositorio privado si se usa Git.

La fecha de desbloqueo se verifica en la función de servidor `/api/calendar`. La API no entrega textos futuros y devuelve 403 en el expediente antes de la fecha. No hay cron, base de datos ni cuentas. Notas y avance del expediente se guardan solo en el navegador. No es un sitio autenticado: cualquier persona con la URL podrá entrar. Una vez abierto el expediente, las soluciones del juego pueden deducirse inspeccionando su JavaScript. No se incluye un bypass de fecha público.

## Probar anticipadamente en local

En PowerShell: `$env:START_DATE='2026-12-09'; $env:FINAL_DATE='2026-12-10'; npm run dev` (usar una fecha ya alcanzada según el reloj real). En Bash: `START_DATE=2026-12-09 FINAL_DATE=2026-12-10 npm run dev`. Cerrar el servidor y quitar las variables antes del despliegue si solo era para probar.

Soluciones privadas: ROBERTO, 42, IZQUIERDA, CARLOS. Las respuestas aparecen solamente dentro del expediente entregado después del desbloqueo.
