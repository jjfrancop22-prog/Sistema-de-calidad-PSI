export default [
  {
    "id": "psi-tecnico-v1-001",
    "prompt": "En un río con mezcla incompleta, ¿cómo se selecciona el punto de muestreo?",
    "options": [
      "Según el objetivo y la representatividad definida en el plan",
      "Donde sea más fácil estacionar",
      "En cualquier punto sin registrar diferencias",
      "Siempre junto a la orilla"
    ],
    "correct": 0,
    "block": "CASO",
    "topic": "Muestreo · Muestreo representativo",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-002",
    "prompt": "¿Cuándo es apropiada una muestra compuesta?",
    "options": [
      "Cuando se desconoce el origen de las muestras",
      "Para sustituir toda medición in situ",
      "Cuando el objetivo y el método permiten integrar variaciones temporales o espaciales",
      "Para cualquier parámetro volátil"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Muestreo · Muestreo compuesto",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-003",
    "prompt": "¿Cómo se evita contaminar una muestra microbiológica al llenar el frasco?",
    "options": [
      "Enjuagar siempre el frasco estéril con agua del sitio",
      "Apoyar la tapa por su cara interna",
      "Evitar tocar el interior del recipiente y de la tapa",
      "Trasvasar desde un recipiente de uso general"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Muestreo · Muestreo microbiológico",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-004",
    "prompt": "Para agua clorada destinada a análisis microbiológico, ¿qué se considera al preparar el recipiente?",
    "options": [
      "Acidificación hasta pH 2",
      "Eliminar cualquier neutralizante",
      "Neutralizante adecuado según el método",
      "Adición de cloro adicional"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Muestreo · Muestreo microbiológico",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-005",
    "prompt": "¿Cómo se selecciona el preservante de una muestra?",
    "options": [
      "Según disponibilidad sin verificar compatibilidad",
      "El mismo ácido para todos los ensayos",
      "Según el color del frasco",
      "Según analito, matriz y método aplicable"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Muestreo · Preservación",
    "source": "ISO/IEC 17025:2017 · 7.4.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-006",
    "prompt": "¿Desde cuándo se controla el tiempo máximo de conservación de una muestra?",
    "options": [
      "Desde que el analista abre el frasco",
      "Desde la facturación",
      "Desde el momento definido por el método, normalmente la toma",
      "Desde la autorización del informe"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Muestreo · Preservación",
    "source": "ISO/IEC 17025:2017 · 7.4.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-007",
    "prompt": "¿Para qué sirve un blanco de equipo de muestreo?",
    "options": [
      "Detectar contaminación residual del equipo y su limpieza",
      "Medir el caudal del río",
      "Estimar directamente la concentración del cliente",
      "Sustituir la muestra original"
    ],
    "correct": 0,
    "block": "CARGO",
    "topic": "Muestreo · Contaminación de campo",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-008",
    "prompt": "¿Qué permite evaluar un duplicado independiente de campo?",
    "options": [
      "Esterilidad de todos los recipientes",
      "Calibración del GPS",
      "Exactitud absoluta sin referencia",
      "Variabilidad asociada al muestreo y análisis"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Muestreo · Contaminación de campo",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-009",
    "prompt": "Si dos frascos pertenecen al mismo punto pero tienen preservantes distintos, ¿cómo se identifican?",
    "options": [
      "Sin distinguirlos hasta el análisis",
      "Con identificación inequívoca que distinga frascos y destino analítico",
      "Con una etiqueta intercambiable",
      "Solo con el nombre del cliente"
    ],
    "correct": 1,
    "block": "CASO",
    "topic": "Muestreo · Cadena de custodia",
    "source": "ISO/IEC 17025:2017 · 7.4.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-010",
    "prompt": "¿Cómo se eligen las soluciones tampón para ajustar o verificar el pH-metro en campo?",
    "options": [
      "Según el intervalo esperado y el procedimiento aplicable",
      "Solo por el color de la solución",
      "Con agua destilada como único patrón",
      "Siempre una única solución sin importar el intervalo"
    ],
    "correct": 0,
    "block": "CARGO",
    "topic": "Muestreo · pH in situ",
    "source": "ISO/IEC 17025:2017 · 6.4.4 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-011",
    "prompt": "¿Qué debe considerarse al comparar conductividades medidas a distintas temperaturas?",
    "options": [
      "El volumen del recipiente únicamente",
      "Solo el número de decimales",
      "La marca del equipo sin considerar temperatura",
      "La compensación o referencia de temperatura exigida por el método"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Muestreo · Conductividad in situ",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-012",
    "prompt": "¿Qué puede sesgar una medición de oxígeno disuelto durante la toma?",
    "options": [
      "Identificar el punto antes de medir",
      "Usar el sensor conforme al método",
      "Registrar la temperatura",
      "Aireación artificial de la muestra"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Muestreo · Oxígeno disuelto",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-013",
    "prompt": "¿Qué se debe evitar al medir turbidez en una cubeta?",
    "options": [
      "Verificar el instrumento",
      "Registrar la unidad",
      "Burbujas, huellas y suciedad en la trayectoria óptica",
      "Identificar la cubeta"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Muestreo · Turbidez",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-014",
    "prompt": "¿Qué se hace si las condiciones meteorológicas están fuera del intervalo permitido para medir ruido?",
    "options": [
      "Promediar con una medición de otro lugar",
      "Aplicar las restricciones del método y documentar o reprogramar",
      "Corregir arbitrariamente los decibelios",
      "Ignorar el viento si el cliente está presente"
    ],
    "correct": 1,
    "block": "CASO",
    "topic": "Muestreo · Ruido ambiental",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-015",
    "prompt": "En muestreo isocinético de partículas, ¿qué busca la condición isocinética?",
    "options": [
      "Igualar la velocidad de aspiración con la velocidad local del gas",
      "Aumentar la aspiración sin límite",
      "Mantener siempre el mismo volumen de agua",
      "Eliminar la necesidad de medir caudal"
    ],
    "correct": 0,
    "block": "CARGO",
    "topic": "Muestreo · Emisiones atmosféricas",
    "source": "ISO/IEC 17025:2017 · 7.3.2 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-016",
    "prompt": "Antes de tomar una alícuota de una muestra heterogénea, ¿qué se considera?",
    "options": [
      "Diluir hasta obtener transparencia",
      "Descartar los sólidos sin consultar el método",
      "Homogeneización apropiada sin alterar el analito",
      "Tomar siempre la capa superior"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Ensayos · Preparación de muestras",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-017",
    "prompt": "Se diluyen 10 mL a 100 mL y se obtienen 3 mg/L en la solución diluida. ¿Cuál es la concentración original?",
    "options": [
      "0,3 mg/L",
      "300 mg/L",
      "30 mg/L",
      "3 mg/L"
    ],
    "correct": 2,
    "block": "CASO",
    "topic": "Ensayos · Diluciones",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-018",
    "prompt": "Una señal supera el intervalo de calibración validado. ¿Qué corresponde?",
    "options": [
      "Reducir manualmente la señal",
      "Extrapolar sin límite",
      "Diluir o aplicar una alternativa permitida y repetir la medición",
      "Informar el último patrón como resultado"
    ],
    "correct": 2,
    "block": "CASO",
    "topic": "Ensayos · Curva de calibración",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-019",
    "prompt": "¿Qué permite detectar un blanco de reactivos?",
    "options": [
      "La identidad del cliente",
      "La densidad de toda muestra",
      "Contribución de reactivos y preparación al resultado",
      "La precisión del muestreo exclusivamente"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Ensayos · Blanco analítico",
    "source": "ISO/IEC 17025:2017 · 7.7.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-020",
    "prompt": "Una muestra adicionada recupera 60 % y el criterio del método es 85–115 %. ¿Qué indica?",
    "options": [
      "Que se debe cambiar el criterio para aceptar",
      "Cumplimiento por ser mayor que cero",
      "Que la muestra contiene exactamente 60 mg/L",
      "Incumplimiento del control de recuperación que debe investigarse"
    ],
    "correct": 3,
    "block": "CASO",
    "topic": "Ensayos · Recuperación",
    "source": "ISO/IEC 17025:2017 · 7.7.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-021",
    "prompt": "¿Qué evalúa principalmente un duplicado analítico de la misma muestra?",
    "options": [
      "Identidad del patrón primario",
      "Exactitud absoluta del método",
      "Representatividad espacial del sitio",
      "Precisión bajo las condiciones de repetición aplicadas"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Ensayos · Precisión",
    "source": "ISO/IEC 17025:2017 · 7.7.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-022",
    "prompt": "Una muestra coloreada interfiere en una determinación espectrofotométrica. ¿Qué procede?",
    "options": [
      "Restar un valor estimado sin evidencia",
      "Cambiar la longitud de onda arbitrariamente",
      "Informar sin considerar el efecto",
      "Aplicar el tratamiento o corrección validada para esa interferencia"
    ],
    "correct": 3,
    "block": "CASO",
    "topic": "Ensayos · Interferencias",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-023",
    "prompt": "¿Cómo se informa un resultado inferior al límite de cuantificación?",
    "options": [
      "Según el criterio de reporte establecido, sin atribuirle una cuantificación no demostrada",
      "Siempre como cero exacto",
      "Como el límite superior de calibración",
      "Como ausencia absoluta del analito"
    ],
    "correct": 0,
    "block": "CARGO",
    "topic": "Ensayos · Límite de cuantificación",
    "source": "ISO/IEC 17025:2017 · 7.8.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-024",
    "prompt": "¿Qué indica crecimiento en un control de esterilidad que debía permanecer sin crecimiento?",
    "options": [
      "Confirmación automática de todos los resultados",
      "Que el medio tiene mayor sensibilidad",
      "Posible contaminación que exige evaluar la validez del lote",
      "Que debe sumarse el crecimiento a cada muestra"
    ],
    "correct": 2,
    "block": "CASO",
    "topic": "Ensayos · Microbiología",
    "source": "ISO/IEC 17025:2017 · 7.7.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  },
  {
    "id": "psi-tecnico-v1-025",
    "prompt": "En un ensayo NMP, ¿qué se utiliza para estimar la concentración?",
    "options": [
      "El promedio de temperaturas de incubación",
      "La masa del medio de cultivo",
      "La combinación de respuestas positivas y negativas y el esquema de diluciones del método",
      "El número de frascos disponibles"
    ],
    "correct": 2,
    "block": "CARGO",
    "topic": "Ensayos · Microbiología",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-026",
    "prompt": "¿Por qué se enfría un recipiente en desecador antes de pesarlo cuando el método lo exige?",
    "options": [
      "Para eliminar la necesidad de tara",
      "Para reducir efectos de humedad y temperatura sobre la pesada",
      "Para sustituir el secado",
      "Para incrementar deliberadamente su masa"
    ],
    "correct": 1,
    "block": "CARGO",
    "topic": "Ensayos · Gravimetría",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-027",
    "prompt": "¿Qué efecto tiene una burbuja inicial en la punta de una bureta?",
    "options": [
      "No tiene efecto en ningún caso",
      "Corrige automáticamente la concentración del titulante",
      "Mejora la exactitud de la lectura",
      "Puede alterar el volumen realmente entregado respecto al leído"
    ],
    "correct": 3,
    "block": "CARGO",
    "topic": "Ensayos · Volumetría",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-028",
    "prompt": "¿Qué se debe considerar si una muestra presenta cloruros elevados en un ensayo de DQO?",
    "options": [
      "Que los cloruros nunca interfieren",
      "La interferencia y su tratamiento según el método y su intervalo aplicable",
      "Que la DQO equivale a la conductividad",
      "Que basta con cambiar la unidad"
    ],
    "correct": 1,
    "block": "CASO",
    "topic": "Ensayos · DQO",
    "source": "ISO/IEC 17025:2017 · 7.2.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-029",
    "prompt": "Se obtienen 0,025 g de residuo en 250 mL. ¿Cuál es la concentración en mg/L?",
    "options": [
      "100 mg/L",
      "1000 mg/L",
      "0,1 mg/L",
      "10 mg/L"
    ],
    "correct": 0,
    "block": "CASO",
    "topic": "Ensayos · Cálculos analíticos",
    "source": "ISO/IEC 17025:2017 · 7.5.1 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": false
  },
  {
    "id": "psi-tecnico-v1-030",
    "prompt": "Un control positivo de un lote analítico falla. ¿Qué se hace antes de informar las muestras asociadas?",
    "options": [
      "Reemplazar el resultado del control por el histórico",
      "Eliminar únicamente el control fallido",
      "Retener los resultados afectados y evaluar la causa y validez del lote",
      "Liberar si las muestras parecen normales"
    ],
    "correct": 2,
    "block": "CASO",
    "topic": "Ensayos · Control de lote",
    "source": "ISO/IEC 17025:2017 · 7.7.3 (contexto); criterio técnico sujeto al método aplicable",
    "difficulty": "MEDIA",
    "critical": true
  }
];
