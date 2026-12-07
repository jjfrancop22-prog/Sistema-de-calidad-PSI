# ELISA SMART IDENTITY — etapa 1, no habilitar en producción todavía
Servicio interno POST /.netlify/functions/metrology-identity. Reutiliza las credenciales SGC, lista de 12 nombres normalizados, bloqueo compartido. No emite sesiones Firebase ni firmas.
Configurar METROLOGY_IDENTITY_SECRET (aleatorio de al menos 32 caracteres) exclusivamente en servidores; nunca VITE ni navegador. Mantener FIREBASE_SERVICE_ACCOUNT_JSON existente. No publicar el secreto en Git. Generar con openssl rand -hex 32.
Contrato interno: Authorization: Bearer <secreto>; JSON {identity,pin} (cadenas). Respuesta: ok y person (personId, name, position, verifiedAt). No registrar cuerpo ni cabeceras. Pendiente: intermediario Metrología, limitación de intentos por origen, vinculación estable por ID, sesión restringida, reglas, FEI, bitácora y PDF. No utilizar como autenticación final.
Prueba realizada: sintaxis Node. No probado con Firebase real. No se cambian reglas ni versión de producción.
