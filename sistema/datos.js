/* Datos de ejemplo del sistema. El nombre, el logo y los colores salen de Ajustes > Tu marca (o de empresa.js).
   Cambia aquí los servicios, precios, páginas y textos de ejemplo por los de tu empresa. */
const EMPRESA = { empresa:CFG.marca, nit:'', representante:'', documento:'', direccion:'', ciudad:CFG.ciudad, correo:CFG.correo, telefono:CFG.telefono, rnt:'', banco:'' };
const WEB = CFG.web ? CFG.web.replace(/\/?$/,'/') : '../', WEB_LOCAL = '../';

/* Páginas para anuncios. Viven en la carpeta paginas/ y se arman solas con estos datos. */
const PAGINAS = [
  { id:'oficial', n:'Página principal', ruta:'paginas/index.html?p=oficial', estado:'Lista', para:'Quien ya conoce la marca y quiere ver todo', cta:'Escribir por WhatsApp' },
  { id:'nuevos', n:'Primera compra', ruta:'paginas/index.html?p=nuevos', estado:'Lista', para:'Personas que nunca han comprado y llegan por un anuncio', cta:'Pedir la cotización' },
  { id:'empresas', n:'Empresas', ruta:'paginas/index.html?p=empresas', estado:'Lista', para:'Empresas que compran seguido o en cantidad', cta:'Agendar una llamada' },
];

/* Cliente ideal, excusas y ganchos por página (método BEmarca) */
const CLIENTES = {
  nuevos:{ promesa:'Resolverlo bien desde la primera vez.', de:'Comparar diez opciones sin saber a quién creerle', a:'Tener una respuesta clara el mismo día', quien:'Persona de 25 a 50 años que encontró la marca en redes o por recomendación. Quiere precio claro y saber quién la atiende.', duele:'Pagar y que no le cumplan lo que le prometieron.', aspira:'Que todo salga bien sin tener que perseguir a nadie.', si:['Valora la atención rápida','Prefiere pagar un poco más por tranquilidad','Quiere hablar con una persona'], no:['Solo busca el precio más bajo','No tiene fecha ni necesidad clara'], excusas:[['Lo voy a pensar.','Claro. Te dejo la cotización guardada hasta el viernes. ¿Qué te gustaría revisar con calma?'],['Está caro.','Te entiendo. Dime qué parte quieres ajustar y te armo una opción que encaje.']], cree:[['Todas las empresas son iguales.','La diferencia está en cómo te atienden cuando algo cambia.']], ganchos:['Te respondemos hoy, no la otra semana.','Precio claro desde el primer mensaje.','Una persona real te atiende de principio a fin.'], publico:'Personas de 25 a 50 años en tu ciudad, con intereses relacionados con el servicio.' },
  empresas:{ promesa:'Un proveedor que no hay que perseguir.', de:'Cotizar cada mes con alguien distinto', a:'Un contacto fijo que ya conoce lo que necesitan', quien:'Encargado de compras, administrador o dueño de una empresa pequeña o mediana que necesita el servicio con frecuencia.', duele:'Proveedores que no responden o que facturan mal.', aspira:'Delegar y olvidarse del tema.', si:['Compra cada mes o cada semana','Necesita factura electrónica','Quiere un solo contacto'], no:['Necesita el servicio una sola vez','Decide solo por precio'], excusas:[['Ya tenemos proveedor.','Perfecto. Déjanos una prueba pequeña y comparas tú mismo.'],['Mándame la información por correo.','Te la mando hoy. ¿Me das quince minutos el jueves para explicártela?']], cree:[['Cambiar de proveedor es un lío.','Nosotros hacemos el cambio y tú solo apruebas.']], ganchos:['Un solo contacto para todo el año.','Factura electrónica el mismo día.','Prueba pequeña, sin contrato largo.'], publico:'Cargos de compras, administración y gerencia en empresas de tu ciudad.' },
};

/* Publicaciones de ejemplo: [días desde hoy, tipo, tema, para qué] */
const CONTENIDO = [
  [0,'Reel','Así trabajamos por dentro','Confianza'],[1,'Historia','Encuesta: ¿qué te gustaría ver?','Conversación'],[2,'Carrusel','Tres errores comunes al elegir este servicio','Guardar'],[4,'Reel','Un cliente cuenta su experiencia','Prueba social'],[5,'Foto','El equipo','Marca'],
  [7,'Historia','Detrás de cámaras de hoy','Cercanía'],[8,'Carrusel','Preguntas que nos hacen siempre','Guardar'],[9,'Reel','El fundador cuenta por qué empezó','Confianza'],[11,'Reel','Antes y después','Deseo'],[12,'Foto','Detalle del producto o servicio','Marca'],
];

/* PRECIOS DE MUESTRA. [nombre, precio venta, costo, unidad] */
const CATALOGO = [['Servicio principal',300000,0,'servicio'],['Servicio premium',650000,0,'servicio'],['Visita o asesoría',120000,0,'hora'],['Plan mensual',900000,0,'mes'],['Producto adicional',45000,0,'unidad'],['Domicilio o transporte',25000,0,'servicio']];

const SEMILLA = {
  reservas:[], eventos:[], gastos:[],
  proveedores:[
    { n:'Proveedor de ejemplo', tipo:'Insumos', estado:'Activo', zona:'Centro', contacto:'Nombre del contacto', nota:'Cámbialo por tu primer proveedor.' },
    { n:'Imprenta', tipo:'Marca', estado:'Por contactar', zona:'', contacto:'', nota:'Para tarjetas, letreros y piezas del brand book.' },
  ],
  flota:[ { n:'Vehículo o equipo principal', color:'', placa:'', estado:'Listo', soat:'', tecno:'', poliza:'', nota:'Borra esta línea si no tienes vehículos ni equipos.' } ],
  tareas:[
    { n:'Poner el logo y los colores en Ajustes > Tu marca', area:'Marca', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Cambiar los servicios y precios de ejemplo por los reales', area:'Ventas', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Revisar los documentos legales con un abogado', area:'Legal', quien:CFG.dueno, estado:'Pendiente', prioridad:'Media' },
    { n:'Imprimir 100 tarjetas desde el brand book', area:'Marca', quien:CFG.equipo, estado:'Pendiente', prioridad:'Media' },
    { n:'Grabar fotos y videos propios del servicio', area:'Contenido', quien:CFG.equipo, estado:'Pendiente', prioridad:'Media' },
    { n:'Publicar la página principal', area:'Web', quien:CFG.equipo, estado:'Pendiente', prioridad:'Media' },
  ],
  cuentas:[
    { n:'Instagram', para:'Vitrina de la marca', estado:CFG.instagram?'Activa':'Por crear', link:CFG.instagram?'https://www.instagram.com/'+CFG.instagram:'https://www.instagram.com', usuario:CFG.instagram?'@'+CFG.instagram:'', quien:CFG.dueno },
    { n:'WhatsApp Business', para:'Atención y ventas', estado:'Activa', link:'https://wa.me/'+CFG.telefono.replace(/\D/g,''), usuario:CFG.telefono, quien:CFG.dueno },
    { n:'Correo', para:'Contacto oficial', estado:'Activa', link:'mailto:'+CFG.correo, usuario:CFG.correo, quien:CFG.dueno },
    { n:'Página web', para:'Sitio oficial', estado:CFG.web?'Activa':'Por crear', link:CFG.web||'https://pages.github.com', usuario:'', quien:CFG.equipo },
    { n:'Google Business Profile', para:'Aparecer en Maps y recibir reseñas', estado:'Por crear', link:'https://business.google.com', usuario:'', quien:CFG.equipo },
    { n:'Meta Business Suite', para:'Anuncios e Instagram', estado:'Por crear', link:'https://business.facebook.com', usuario:'', quien:CFG.equipo },
    { n:'TikTok', para:'Videos cortos', estado:'Por crear', link:'https://www.tiktok.com', usuario:'', quien:CFG.equipo },
    { n:'Dominio propio', para:'Web y correos con el nombre de la marca', estado:'Por crear', link:'https://www.namecheap.com', usuario:'', quien:CFG.equipo },
    { n:'Pasarela de pago', para:'Cobrar con tarjeta', estado:'Por crear', link:'https://wompi.com', usuario:'', quien:CFG.dueno },
    { n:'Gestor de contraseñas', para:'Guardar todas las claves en un solo sitio', estado:'Por crear', link:'https://1password.com', usuario:'', quien:CFG.dueno },
    { n:'Canva', para:'Piezas rápidas con la marca', estado:'Por crear', link:'https://www.canva.com', usuario:'', quien:CFG.equipo },
  ],
};

/* Permisos para operar en Colombia: [id, nombre, entidad, nota]. Revísalos con tu contador. */
const PERMISOS = [
  ['rut','RUT','DIAN','Registro de la persona o de la empresa ante la DIAN.'],
  ['empresa','Sociedad y NIT','Cámara de Comercio','Separa los bienes de la empresa de los personales.'],
  ['factura','Facturación electrónica','DIAN','Necesaria para cobrar a empresas.'],
  ['datos','Política de datos publicada','SIC','Ley 1581 de 2012. El texto está en Documentos.'],
  ['marca','Registro de la marca','SIC','Revisar primero si el nombre está libre en tu clase.'],
  ['seguros','Póliza de responsabilidad civil','Aseguradora','Que nombre la actividad real de la empresa.'],
  ['empleo','Contratos y seguridad social del equipo','UGPP','Un trabajador con sueldo y horario suele ser un contrato laboral.'],
  ['sector','Permisos propios de tu sector','Según la actividad','Algunos negocios necesitan registro o licencia especial. Pregúntale a tu contador.'],
];

/* Protocolos: lo que hace el equipo en cada servicio, en orden */
const PROTOCOLOS = [
  { id:'atencion', n:'Primer mensaje', pasos:['Responder en menos de diez minutos en horario laboral','Saludar con el nombre y presentarse','Preguntar qué necesita, para cuándo y para cuántos','Enviar la cotización desde el cotizador','Guardar la reserva en el sistema','Escribir al día siguiente si no responde'] },
  { id:'entrega', n:'Día del servicio', pasos:['El día antes: confirmar hora, lugar y datos','Revisar que todo esté listo una hora antes','Llegar o empezar a tiempo','Hacer el servicio según lo acordado','Preguntar al final si quedó todo bien','Marcar la reserva como terminada'] },
  { id:'problema', n:'Cuando algo falla', pasos:['Responder en menos de cinco minutos, aunque no haya solución','Decir qué pasó en una frase, sin culpar a nadie','Ofrecer dos salidas concretas','Resolver primero y hablar de dinero después','Anotar la novedad en la reserva','Escribir al cliente al día siguiente'] },
  { id:'cierre', n:'Cobro y reseña', pasos:['Cobrar el saldo el mismo día','Enviar la factura','Dos días después: pedir la reseña con el link','A los 30 días: escribir para saber cómo va','Guardar gustos y fechas especiales para la próxima vez'] },
];

const VOZ = { es:['Habla claro y en frases cortas','Trata al cliente de tú, con respeto','Promete solo lo que el equipo puede cumplir','Muestra el trabajo real, no fotos de internet'], no:['Palabras vacías como el mejor o el número uno','Urgencia falsa o "últimos cupos" que no son verdad','Muchos emojis en piezas oficiales','Precios escondidos'], frases:['Te respondemos hoy.','Hecho con cuidado.','Una persona real te atiende.','Lo que prometemos, lo cumplimos.'] };

/* Piezas de marca: [id, nombre, medida y material, generador en el brand book] */
const PIEZAS = [
  ['tarjetas','Tarjetas','90 × 50 mm, papel grueso','tarjeta'],['bandera','Bandera o pendón','150 × 100 cm, impresión por los dos lados','bandera'],['manillas','Manillas o cintas','15 × 350 mm, tejidas','manilla'],['letrero','Letrero con nombre','A3 horizontal, con el nombre del cliente','letrero'],
  ['bienvenida','Sobre y tarjeta de agradecimiento','Sobre C6, tarjeta A6',''],['uniforme','Uniforme','Camiseta o camisa con el logo bordado de 45 mm',''],['papeleria','Carpeta y papel membrete','Carta, papel de 120 g',''],
  ['equipaje','Empaque o bolsa','Bolsa de papel o tela con el logo',''],['camioneta','Marca en el vehículo','Logo de 18 cm en la puerta, vinilo mate',''],
];

/* Carpeta legal de la empresa: [nombre, grupo, entidad, para qué sirve o cuándo se pide] */
const PAPELES = [
  ['Documento de constitución y estatutos','Sociedad','Cámara de Comercio','Crea la empresa. El formato está en Administración.'],
  ['Certificado de existencia y representación','Sociedad','Cámara de Comercio','Bancos y clientes suelen pedirlo con menos de 30 días de expedido.'],
  ['Matrícula mercantil','Sociedad','Cámara de Comercio','Se renueva entre el 1 de enero y el 31 de marzo.'],
  ['Cédula del representante legal','Sociedad','Registraduría','Copia por los dos lados.'],
  ['Libro de actas y libro de accionistas','Sociedad','Cámara de Comercio','Se registran una vez y se mantienen al día.'],
  ['RUT de la empresa','Impuestos','DIAN','Revisar que incluya las actividades reales de la empresa.'],
  ['Firma electrónica','Impuestos','DIAN','Para declarar y firmar. Anotar aquí solo la fecha en que vence, nunca la clave.'],
  ['Autorización de facturación','Impuestos','DIAN','Tiene fecha de vencimiento y rango de números.'],
  ['Registro de industria y comercio','Impuestos','Alcaldía de tu ciudad','Impuesto por la actividad en la ciudad.'],
  ['Beneficiarios finales','Impuestos','DIAN','Dice quiénes son los dueños reales. Confirmar plazos con el contador.'],
  ['Póliza de responsabilidad civil','Seguros','Aseguradora','Debe nombrar la actividad real de la empresa.'],
  ['Afiliación a ARL','Equipo','Administradora de riesgos','Antes del primer día de trabajo.'],
  ['Afiliaciones a salud, pensión y caja','Equipo','EPS, fondo y caja','Una por trabajador.'],
  ['Sistema de seguridad y salud','Equipo','Ministerio del Trabajo','Se autoevalúa cada año.'],
  ['Solicitud de registro de marca','Marca','SIC','El registro dura 10 años y se renueva.'],
  ['Certificación bancaria','Banco','Banco','A nombre de la sociedad, para recibir pagos de clientes.'],
];
/* [qué, cada cuánto, meses (1-12), quién] · fechas exactas: según el NIT y el calendario del año */
const DEBERES = [
  ['Renovar matrícula mercantil','Cada año',[1,2,3],CFG.dueno],['Asamblea ordinaria y aprobación de cuentas','Cada año',[1,2,3],'Socios'],
  ['Declaración de IVA','Cada dos o cuatro meses',[1,3,5,7,9,11],'Contador'],['Retención en la fuente','Cada mes',[1,2,3,4,5,6,7,8,9,10,11,12],'Contador'],
  ['Declaración de renta','Cada año',[4,5],'Contador'],['Información exógena','Cada año',[4,5,6],'Contador'],['Industria y comercio','Según calendario de la ciudad',[],'Contador'],
  ['Seguridad social y nómina electrónica','Cada mes',[1,2,3,4,5,6,7,8,9,10,11,12],'Contador'],['Prima de servicios','Dos veces al año',[6,12],CFG.dueno],['Cesantías al fondo','Cada año',[2],'Contador'],['Autoevaluación de seguridad y salud','Cada año',[12,1],CFG.dueno],
];
SEMILLA.papeles = PAPELES.map(([n,tipo,entidad,nota]) => ({ n, tipo, entidad, nota, estado:'Falta', numero:'', expedido:'', vence:'', link:'' }));
