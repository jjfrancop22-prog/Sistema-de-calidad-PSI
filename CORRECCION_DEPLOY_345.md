# V1.2.345 — Corrección de despliegue
Se renombró src/facilityDocument330.mjs a src/facilitySnapshot330.mjs para evitar nombres ambiguos en sistemas de archivos insensibles a mayúsculas y se actualizaron todas sus importaciones, incluida la función facility-control-report. El contenido del módulo permanece intacto. No se modificaron reglas Firebase ni la integración metrológica.
El registro de Netlify indicaba package.json 1.2.324, distinto de la versión entregada 1.2.344: verificar rama, commit y archivos publicados.
Copiar el ZIP completo sobre el repositorio, conservar .git y .env locales, eliminar el antiguo src/facilityDocument330.mjs si existe. Confirmar que src/facilitySnapshot330.mjs y package.json están incluidos en el commit.
Pruebas: node --test tests/*.test.mjs (47/47); revisión de imports relativos sin faltantes. Compilación Vite y empaquetado Netlify pendientes de ejecución con dependencias instaladas.
