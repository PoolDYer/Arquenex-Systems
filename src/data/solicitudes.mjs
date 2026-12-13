export const tipos = {web:'Desarrollo web',movil:'Desarrollo móvil',facturacion:'Facturación electrónica',ia:'Inteligencia artificial',gestion:'Sistemas de gestión',automatizacion:'Automatizaciones'}
const rubros='Tienda|Minimarket|Restaurante|Hotel|Ferretería|Taller|Colegio|Consultorio|Distribuidora|Constructora|Transporte|Industria|Servicios|Otro'
const modulos={
 Restaurante:'Mesas|Carta digital|Comandas|Pantalla de cocina|Pedidos|Reservas|Delivery|Ingredientes|Caja|Reportes|Facturación',
 Hotel:'Habitaciones|Reservas|Huéspedes|Entradas y salidas|Disponibilidad|Limpieza|Consumos|Tarifas por temporada|Caja|Facturación',
 Colegio:'Matrículas|Estudiantes|Docentes|Cursos|Horarios|Asistencia|Calificaciones|Pensiones|Comunicados|Portal de padres|Reportes'
}
const general='Ventas|Compras|Inventario|Productos|Categorías|Proveedores|Clientes|Caja|Créditos|Devoluciones|Facturación electrónica|Reportes|Usuarios y permisos'
const si='Sí|No|Por definir'
const q=(id,label,values='text',many=false,required=true)=>({id,label,options:values.includes('|')?values.split('|'):null,type:values.includes('|')?'choice':values,many,required})
const m=(id,label,list)=>q(id,label,list,true)
const opt=(id,label,type='text')=>q(id,label,type,false,false)
const volume='1 a 10|11 a 50|51 a 100|101 a 500|501 a 1000|Más de 1000|Por definir'
const scale='1–2|3–5|6–10|11–15|16–30|31–60|61–100|Más de 100|Por definir'
const page=(title,...fields)=>({title,fields:fields.filter(Boolean)})
export function pages(t,a){
 const has=(id,value)=>Array.isArray(a[id])&&a[id].includes(value)
 const vendor=q('sistema','¿Qué sistema usas actualmente?','text')
 const admin=q('panel','¿Necesitas un panel de administración?',si)
 const details={
 web:[
 page('Objetivo y contenido',m('objetivo','¿Qué quieres conseguir?','Presentar mi empresa|Vender productos|Ofrecer servicios|Recibir reservas|Captar clientes|Gestionar procesos|Enseñar en línea|Otro'),
 m('secciones','¿Qué secciones necesitas?','Inicio|Nosotros|Servicios|Catálogo|Portafolio|Galería|Blog|Testimonios|Preguntas frecuentes|Contacto|Otra|Por definir'),
 q('pantallas','Páginas o pantallas','1|2 a 5|6 a 10|11 a 20|Más de 20|Por definir')),
 page('Experiencia web',m('funciones','¿Qué podrán hacer los visitantes?','Registrarse|Consultar productos|Hacer pedidos|Reservar|Usar carrito|Pagar en línea|Descargar documentos|Subir archivos|Consultar pedidos|Contactar por WhatsApp|Conversar con IA|Ver mapas|Solo leer contenido|Otra'),
 has('funciones','Pagar en línea')&&q('pasarela','¿Qué medio de pago deseas integrar?'),
 admin,a.panel==='Sí'&&m('administrar','¿Qué deseas administrar?','Textos e imágenes|Productos y precios|Pedidos|Reservas|Clientes|Permisos|Promociones|Reportes|Otro'),
 q('estilo','Estilo visual','Minimalista|Corporativo|Moderno|Elegante|Tecnológico|Creativo|Personalizado|Por definir'),
 q('marca','Identidad visual','Manual y logotipo|Solo logotipo|Necesito crearla|Por definir'),
 opt('ejemplo','Enlace de referencia','url'))],
 movil:[
 page('Plataformas y usuarios',q('objetivo','Uso principal','Ventas|Delivery|Reservas|Educación|Gestión|Atención|Transporte|Comercio electrónico|Servicios|Uso interno|Otro'),
 m('plataformas','¿En qué dispositivos funcionará?','Android|iPhone|Tablets|Web instalable|Por definir'),
 m('roles','¿Quiénes la usarán?','Clientes|Administradores|Vendedores|Repartidores|Trabajadores|Proveedores|Supervisores|Otros'),
 q('permisos','¿Funciones distintas por perfil?',si)),
 page('Funciones de la aplicación',m('funciones','Selecciona las necesarias','Inicio de sesión|Perfil|Notificaciones|Cámara|QR|GPS|Seguimiento en tiempo real|Chat|Videollamadas|Pagos|Firma digital|Documentos|Sin conexión|Sincronización|IA|Otra'),
 admin,q('pantallas','Pantallas estimadas','1 a 5|6 a 10|11 a 20|Más de 20|Por definir'),
 q('tiendas','¿Necesitas ayuda para publicar la app?',si),q('archivos','¿Se guardarán fotos, videos o documentos?',si))],
 facturacion:[
 page('Emisión actual',q('emision','¿Cómo emites tus comprobantes?','Portal SUNAT|Proveedor externo|Sistema propio|Aún no emito|Otro'),
 m('documentos','Documentos que necesitas','Boletas electrónicas|Facturas electrónicas|Notas de crédito|Notas de débito|Guías de remisión|Cotizaciones|Proformas|Tickets internos|Órdenes de venta|Otro'),
 q('volumen','Comprobantes por mes','Hasta 100|101 a 500|501 a 1000|1001 a 5000|5001 a 10000|Más de 10000|Por definir'),
 q('cajas','Cajas o puntos de venta','number')),
 page('Operación e integración',m('funciones','Funciones adicionales','Inventario|Clientes|Proveedores|Compras|Caja|Cuentas por cobrar|Créditos|Multimoneda|Reportes contables|Impresión térmica|WhatsApp|Correo|Excel, PDF y XML|Ninguna|Otra'),
 q('integrar','¿Qué buscas?','Sistema nuevo|Integrar al actual|Por definir'),
 a.integrar==='Integrar al actual'&&vendor,q('certificado','¿Tienes certificado digital vigente?',si),
 opt('proveedor','Proveedor actual'),q('offline','¿Trabajarás sin conexión?',si),q('sedes','¿Acceso desde varias sedes?',si))],
 ia:[
 page('Trabajo del agente',m('objetivo','¿Qué debe resolver?','Atención|Preguntas frecuentes|Recomendaciones|Cotizaciones|Reservas|Pedidos|Seguimiento|Análisis de documentos|Generación de documentos|Clasificación|Procesos internos|Otro'),
 m('canales','Canales','WhatsApp|Instagram|Messenger|Telegram|Web|Correo|Aplicación|Sistema empresarial|Voz|Otro'),
 m('entradas','¿Qué procesará?','Texto|Audios|Fotos|PDF|Excel|Formularios|Base de datos|Historial|Otro')),
 page('Acciones y conocimiento',m('acciones','Acciones permitidas','Consultar|Registrar clientes|Actualizar registros|Consultar disponibilidad|Agendar|Generar proformas|Enviar documentos|Derivar a asesores|Otra'),
 m('fuentes','Fuentes de información','Catálogo|Web|Documentos|Excel|Base de datos|Sistema existente|Crear base de conocimiento|Otra'),
 q('tono','Estilo de atención','Profesional|Formal|Amigable|Comercial|Técnico|Personalizado'),
 q('idiomas','Idiomas de atención'),admin)],
 gestion:[
 page('Tu operación',m('actual','¿Cómo trabajas hoy?','Registros manuales|Excel|Google Sheets|WhatsApp|Sistema anterior|Varias aplicaciones|Sin sistema|Otro'),
 m('modulos','¿Qué necesitas gestionar?',(Object.hasOwn(modulos,a.rubro)?modulos[a.rubro]+'|Inventario|Ventas':general)+'|Otro')),
 page('Detalle de los módulos',
 has('modulos','Inventario')&&m('inventario','Control de inventario','Productos|Entradas y salidas|Stock mínimo|Código de barras|QR|Vencimientos|Lotes|Múltiples almacenes|Transferencias|Historial|Valorización|Importar Excel|Otro'),
 has('modulos','Ventas')&&m('ventas','Operaciones de venta','Registro|Punto de venta|Descuentos|Métodos de pago|Crédito|Devoluciones|Tickets|Comisiones|Historial|Apertura y cierre|Otra'),
 q('roles','¿Quiénes utilizarán el sistema?'),q('permisos','¿Necesitas permisos por perfil?',si),
 m('dispositivos','Dispositivos','Computadora|Celular|Tablet|Otro'),q('offline','¿Trabajarás sin conexión?',si))],
 automatizacion:[
 page('Proceso actual',m('tarea','¿Qué tareas quieres automatizar?','Mensajes|Documentos|Registro de datos|Excel|Reportes|Correos|Pedidos|Seguimiento|Extracción de datos|Sincronización|Otra'),
 m('herramientas','Herramientas que utilizas','Excel|Word|Sheets|Drive|Gmail|Outlook|WhatsApp|Formularios|Bases de datos|CRM|ERP|Sistema propio|Otra'),
 q('frecuencia','¿Qué inicia el proceso?','Mensaje|Correo|Formulario|Archivo|Hora fija|Intervalo|Botón|Ejecución continua|Otro'),
 a.frecuencia==='Intervalo'&&q('intervalo','¿Cada cuánto tiempo?')),
 page('Resultado esperado',m('acciones','¿Qué debe producir?','PDF|Excel|Actualizar datos|Notificar|Reporte|Registrar en otro sistema|Clasificar con IA|Pedir aprobación|Otro'),
 q('volumen','Registros o documentos al día',volume),q('tiempo','Tiempo diario actual','Menos de 30 min|30 a 60 min|1 a 3 horas|3 a 5 horas|Más de 5 horas|Por definir'),
 admin,q('alertas','¿Necesitas avisos de errores?',si))]
 }

 return [
 page('Tu proyecto',q('rubro','Rubro del negocio',rubros),a.rubro==='Otro'&&q('otroRubro','Indica tu rubro'),
 q('idea',t==='automatizacion'?'Describe paso a paso la tarea que haces hoy':'¿Qué necesitas resolver y cómo debería funcionar?','textarea'),
 opt('empresa','Empresa o proyecto'),opt('ciudad','Ciudad')),
 ...details[t],
 page('Capacidad y alcance',
 ['gestion','facturacion'].includes(t)&&opt('trabajadores','Trabajadores','number'),
 ['gestion','facturacion'].includes(t)&&q('sucursales','Establecimientos','number'),
 t==='web'&&q('dominio','¿Ya tienes dominio?',si),
 t==='web'&&opt('visitas','Visitas diarias previstas','number'),
 ['web','gestion','movil'].includes(t)&&opt('registros',t==='movil'?'Usuarios registrados':'Productos o registros','number'),
 t==='gestion'&&q('operaciones','Operaciones al día',volume),
 t==='ia'&&q('conversaciones','Conversaciones al día','1 a 25|26 a 50|51 a 100|101 a 500|Más de 500|Por definir'),
 t==='ia'&&opt('mensajes','Mensajes por conversación','number'),
 t==='ia'&&opt('asesores','Asesores humanos','number'),
 ['ia','automatizacion'].includes(t)&&q('continuo','¿Debe funcionar las 24 horas?',si),
 q('servidor','¿Dónde funcionará?','Necesito alojamiento en la nube|Servidor propio|Equipo local|Por definir'),
 a.servidor==='Necesito alojamiento en la nube'&&q('simultaneos',
   t==='ia'?'Conversaciones simultáneas en hora punta':
   t==='automatizacion'?'Tareas simultáneas en hora punta':
   'Personas conectadas al mismo tiempo en hora punta',scale),
 !a.sistema&&opt('existente','Sistema actual e integraciones necesarias'),
 q('migrar','¿Hay información que migrar?',si),a.migrar==='Sí'&&q('origen','¿Qué datos, en qué formato y cuántos?')),
 page('Entrega y contacto',q('plazo','¿Para cuándo lo necesitas?','Lo antes posible|En un mes|En 1 a 3 meses|Más adelante|Por definir'),
 q('capacitacion','¿Necesitas capacitación?',si),q('mantenimiento','¿Necesitas mantenimiento?',si),
 opt('extras','Otras funciones o detalles','textarea'),q('nombre','Nombre y apellido'),
 q('telefono','WhatsApp con código de país','tel'),opt('email','Correo electrónico','email'))]
}
export function invalid(f,v){
 if(v==null||v===''||(Array.isArray(v)&&!v.length)) return f.required
 if(f.many)return !Array.isArray(v)||v.length>f.options.length||new Set(v).size!==v.length||v.some(x=>!f.options.includes(x))||v.length>1&&v.some(x=>exclusive.includes(x))
 if(typeof v!=='string'||!v.trim()||v.length>(f.type==='textarea'?1200:150)||/[\x00-\x08\x0b-\x1f]/.test(v))return true
 if(f.options)return !f.options.includes(v)
 if(f.type==='tel')return !/^\+?[1-9]\d{7,14}$/.test(v.replace(/[ ()-]/g,''))
 if(f.type==='email')return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
 if(f.type==='url')return !/^https?:\/\/[^\s/]+/i.test(v)
 if(f.type==='number')return !/^\d{1,9}$/.test(v)
 return false
}
export const exclusive=['Ninguna','Por definir','Solo leer contenido','Sin sistema']

