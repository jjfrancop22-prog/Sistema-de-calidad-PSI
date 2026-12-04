# ELISA Design System · 1.2.256
Importar desde `src/ElisaUI.jsx`. La hoja `elisaDesign256.css` contiene tokens y estilos; los estilos de botones y KPI se limitan al shell `.elisaUnified`.

- ElisaRefresh: `busy`, `disabled`, `onClick`; conserva el mecanismo de consulta del módulo. No implementa caché.
- ElisaButton: `variant` primary/secondary, atributos nativos; tipo button por defecto.
- ElisaKpi: `label`, `value`, `selected`, `tone`, `onClick`; selección accesible mediante aria-pressed. Tonos info/success/warning/danger/neutral.
- ElisaActions: menú nativo details/summary; usado en ControlledFormatPanel.
- ElisaHeader, ElisaStatus, ElisaEmpty, ElisaTable, ElisaFilters: disponibles para adopción gradual.

Migración inicial: botones de actualización en 22 archivos de módulos; KPI en Formación, Supervisión y Seguimiento; panel documental compartido. Se conservan handlers, filtros y permisos. No se migran indiscriminadamente botones de aprobación, firmas ni formularios.

Validar en navegador: actualización y bloqueo durante carga, filtros KPI, vista previa y Biblioteca, navegación por teclado, pantalla móvil. Ejecutar npm install y npm run build antes de publicar. Las pruebas SHA-256 existentes no validan la interfaz.
