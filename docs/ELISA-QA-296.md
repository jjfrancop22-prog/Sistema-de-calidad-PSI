# ELISA UNIVERSAL QUALITY ASSURANCE — 1.2.296
Base 1.2.295. Revisión parcial, no certificación SAE.

| Documento | Cambio | Pendiente |
|---|---|---|
| MC1502 | QR de inicio genérico reemplazado por PSI-DOC | impresión y escaneo |
| MC1507, MC1509, MC1519 | PSI-DOC adicional en impresión, sin retirar constancias FEI existentes | impresión y escaneo |
| MC1513 | margen inferior ampliado para evitar proximidad de nota y QR | paginación real; QR FEI de aprobación no implementado (origen no disponible en FeiCenter) |
| Capítulo 4 | mecanismos previos conservados | verificar modalidades y firmas reales |
| Capítulo 5 | mecanismos previos conservados | control de cambios y actas: validación real |
| Plantillas estáticas | 11 archivos PSI PDF abiertos y dimensiones verificadas; originales intactos | verificar QR y gestionar actualización documental autorizada |

30 pruebas Node aprobadas (5 nuevas inspecciones estáticas, no pruebas de renderizado). Build bloqueado: Vite no instalado. No se han escaneado QR ni verificado firmas en Firebase. No se modificaron reglas, versiones de formatos ni PDF originales. PSI-DOC identifica una emisión; no verifica integridad de bytes ni sustituye FEI.

## Protocolo de aceptación en navegador
1. Ejecutar npm install, npm run build y npx netlify dev.
2. Abrir cada formato de la matriz ELISA-QR-295.md; emitir plantilla, borrador, registro firmado e histórico cuando proceda.
3. Revisar márgenes, saltos, legibilidad y QR con cámara. Cotejar código y edición; FEI debe abrir registro autorizado y comprobar huella.
4. Comprobar que registros no firmados no se presentan como firmados. Registrar resultado, fecha, evaluador y evidencia por modalidad. No usar datos reales en pruebas no autorizadas.
