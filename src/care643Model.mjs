// Familias históricas de referencia; controles alineados con IE15 Ed.03. No constituye aprobación técnica.
export const families=[
['Electroquímicos / agua','pHmetro, conductímetro, multiparámetro, OD','Daño de sensores, humedad, contaminación, golpes','Estuche; protección de sensor; solución de almacenamiento cuando aplique; limpieza y acondicionamiento según fabricante.'],
['Ópticos','Turbidímetro, clorímetro, UV-Visible','Óptica, celdas, polvo, humedad, golpes','Protección óptica; celdas limpias y separadas; evitar abrasión y humedad.'],
['Temperatura / ambiente','Termómetros, termohigrómetros, estrés térmico','Golpes, exposición extrema, estabilización','Estuche; evitar choque térmico innecesario; estabilización cuando corresponda.'],
['Acústica','Sonómetros, dosímetros, calibradores acústicos','Micrófono, humedad, golpes, accesorios','Estuche rígido; proteger micrófono y preamplificador; accesorios completos.'],
['Vibraciones','Vibrómetro, acelerómetros','Sensor, cable, conectores, golpes','Estuche; proteger acelerómetro y cables; no forzar conectores.'],
['Partículas / aire','Medidores de partículas','Entradas, contaminación, polvo, humedad','Proteger entradas; limpieza externa; evitar obstrucciones y contaminación cruzada.'],
['Gases / COV / seguridad','TESTO, analizadores NOx/SO2, explosímetro, COV','Sensores, sondas, líneas, condensación, contaminación','Proteger sondas y conexiones; purga y acondicionamiento según fabricante; evitar líquidos.'],
['Emisiones isocinéticas','Consola, bomba, sonda, Pitot, portafiltro, líneas','Golpe, rotura, contaminación, pérdida de componentes','Embalaje modular; inventario de componentes; protección de vidrio y sondas; limpieza específica.'],
['Patrones físicos','Masas y otros patrones','Golpes, rayaduras, grasa, polvo, corrosión','Estuche específico; mínima manipulación; protección contra contacto y contaminación.'],
['Material volumétrico / vidrio','Pipetas, buretas, matraces, probetas','Rotura, contaminación, abrasión','Separación e inmovilización; embalaje protector; rotulado FRÁGIL.'],
['Equipos fijos / difícil movilización','Digestores, destiladores, incubadoras, baños, instrumentales','Desalineación, conexiones, componentes móviles','Desconexión controlada; asegurar componentes; posición indicada; reinstalación y evaluación.']];
export const controls=[['Manipulación','IE15 §5–7','Inspección, protección de componentes y manipulación autorizada.'],['Transporte','IE15 §8, 10–12','Embalaje, custodia, salida, retorno e inspección.'],['Almacenamiento','IE15 §9','Ubicación segura y condiciones compatibles con el fabricante.'],['Uso','IE15 §6–7','Estado metrológico, autorización y comprobaciones aplicables.'],['Mantenimiento','IE15 §16','Programa e historial en ERP Metrológico; retorno sujeto a evaluación.'],['Contaminación y deterioro','IE15 §13–14','Limpieza compatible, prevención de contaminación cruzada y suspensión ante anomalías.']];
export const normalizeCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
export const docGroups=[['PG04','Gestión de equipos',['PG04','PSIPG04','PGLABPSI04']],['IE15','Instructivo operativo integral',['IE15','PSIIE15','IELABPSI15']],['IE05','Transporte y manipulación · revisión de integración',['IE05','PSIIE05','IELABPSI05']]];
export function findCareDocs(items,aliases){return items.filter(d=>aliases.includes(normalizeCode(d.code)));}
export function filterFamilies(q){const s=String(q||'').trim().toLocaleLowerCase('es');return families.filter(r=>r.join(' ').toLocaleLowerCase('es').includes(s));}
