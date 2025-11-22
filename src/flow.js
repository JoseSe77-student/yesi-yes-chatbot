// flow.js
// Implementación del flujo que tenías en Twilio Studio, pero en Node.js

function bienvenidaMessage() {
  return (
    '💕 *¡Bienvenido/a a Yesi Yes!* Soy *YesiBot*.\n\n' +
    'Te ayudo a que tu mensaje llegue organizado con nuestras asesoras.\n\n' +
    'Elige una opción enviando solo el número:\n\n' +
    '1️⃣ Hacer pedido / tengo un código del en vivo\n' +
    '2️⃣ Preguntas frecuentes (envíos, ubicación, pago)\n' +
    '3️⃣ Seguimiento de mi pedido\n' +
    '4️⃣ Información de la tienda\n' +
    '5️⃣ Hablar con una asesora\n\n' +
    '🕒 Horario de atención humana: *8:00 a 17:30*. Fuera de horario igual puedo recibir tus datos y una asesora te responderá en cuanto ingrese.\n\n' +
    '(Puedes escribir "regresar" en cualquier momento para volver a este menú.)'
  );
}

function pedidoCodigoLiveMessage() {
  return (
    '🛒 *Hacer pedido / tengo un código del en vivo*\n\n' +
    'Perfecto, para adelantar tu pedido por WhatsApp necesito que me envíes en un solo mensaje (puedes copiar/pegar y llenar):\n\n' +
    '1️⃣ *Código o nombre del producto* (por ejemplo: ROSADO, CARRO, COCINA, o captura de pantalla)\n' +
    '2️⃣ *Cantidad* que deseas\n' +
    '3️⃣ *Color / talla* (si aplica)\n' +
    '4️⃣ *Nombre completo*\n' +
    '5️⃣ *Departamento y municipio*\n' +
    '6️⃣ *Dirección de entrega* (con referencia clara)\n' +
    '7️⃣ *Teléfono(s) de contacto* (1 o 2 números)\n' +
    '8️⃣ *Método de pago* (depósito o transferencia)\n\n' +
    '✅ Una asesora revisará existencias, tallas y colores, confirmará el total y te enviará las cuentas para el pago.\n\n' +
    '🕒 Si escribes fuera de horario, tu información quedará guardada y una asesora te responderá a partir de las 8:00 a.m.\n\n' +
    'Escribe "regresar" para ir al menú principal.'
  );
}

function preguntasFrecuentesMessage() {
  return (
    '❓ *Preguntas frecuentes Yesi Yes*\n\n' +
    '📍 *¿Dónde están ubicados?*\n' +
    'Contamos con tienda física en *Quetzaltenango*.\n' +
    'Ubicación en Google Maps: {LINK_MAPS}\n\n' +
    '🚚 *¿Hacen envíos a todo el país?*\n' +
    'Sí, realizamos *envíos seguros a todo Guatemala* por medio de Cargo Expres.\n' +
    'Costo de envío aproximado: *Q35* (puede variar según la zona).\n\n' +
    '⏱️ *¿Cuánto tarda en llegar mi paquete?*\n' +
    'Normalmente entre *1 y 3 días hábiles* después de confirmado el pago y generado el envío (puede variar por la empresa de mensajería).\n\n' +
    '💵 *¿Pago contra entrega?*\n' +
    'Nuestra forma principal de pago es *depósito o transferencia bancaria*. Si necesitas otra opción, una asesora lo revisará contigo.\n\n' +
    '📲 *¿Puedo ver más productos?*\n' +
    'Puedes ver productos y precios en nuestra página y redes sociales. También puedes enviar *captura de pantalla* de lo que te guste y una asesora te ayudará con el detalle.\n\n' +
    'Escribe:\n' +
    '1️⃣ Hacer pedido\n' +
    '3️⃣ Seguimiento de pedido\n' +
    '5️⃣ Hablar con una asesora\n\n' +
    'O "regresar" para volver al menú.'
  );
}

function seguimientoPedidoMessage() {
  return (
    '📦 *Seguimiento de mi pedido*\n\n' +
    'Para ayudarte a revisar el estado de tu pedido, por favor envía en un solo mensaje:\n\n' +
    '1️⃣ *Nombre completo*\n' +
    '2️⃣ *Teléfono con el que hiciste el pedido*\n' +
    '3️⃣ *Fecha aproximada* en la que realizaste la compra\n' +
    '4️⃣ Indica si ya *enviaste boleta de depósito / transferencia* (si puedes, adjunta la imagen)\n' +
    '5️⃣ Si tienes *número de guía* de Cargo Expres, también envíalo\n\n' +
    'Con estos datos una de nuestras asesoras revisará tu caso y te responderá en el mismo chat.\n\n' +
    '🕒 Respuesta humana en horario de atención: *8:00 a 17:30*.\n\n' +
    'Escribe "regresar" para volver al menú principal.'
  );
}

function infoTiendaMessage() {
  return (
    '🏬 *Información de la tienda Yesi Yes*\n\n' +
    '📍 *Ubicación física:*\n' +
    'Yesi Yes – Tienda en Quetzaltenango\n' +
    'Ubicación en Google Maps: https://www.google.com/maps/dir//14.6689108,-90.8112687/@14.6685889,-90.8112595,19.22z?entryttu&g_epEgoyMDI1MDEyNy4wIKXMDSoASAFQAw%3D%3D\n\n' +
    '🕒 *Horario de atención en tienda y WhatsApp:*\n' +
    'De *8:00 a.m. a 5:30 p.m.* (hora de Guatemala).\n\n' +
    '📞 *Teléfonos y WhatsApp de contacto:*\n' +
    '• Número principal: *5717-0324*\n' +
    '• Otros números operativos: *5043-8610*, *3016-7871* (ejemplo; ajustar según listado final)\n\n' +
    '📲 Redes sociales:\n' +
    '• Facebook: https://www.facebook.com/tiendadebellza?locale=es_LA\n' +
    '• Instagram: https://www.instagram.com/yesi_yes_/?igshbXR2aGZmcjh5OGty#\n' +
    '• TikTok: https://www.tiktok.com/@yesi_yes01?_tZM-8tb3n9RTwJS&_r1\n\n' +
    'Escribe "regresar" para volver al menú principal.'
  );
}

function hablarAsesoraMessage() {
  return (
    '👩🏻‍💼 *Hablar con una asesora*\n\n' +
    'Listo, tu chat quedará marcado para ser atendido por una de nuestras 5 asesoras.\n\n' +
    'Para agilizar tu atención, puedes enviar desde ya:\n' +
    '• Si vienes de un en vivo: *código del producto* o captura de pantalla\n' +
    '• Si quieres hacer pedido: nombre, dirección completa, teléfono(s) y método de pago\n' +
    '• Si es una duda: explícanos brevemente qué necesitas (envío, producto, pago, etc.)\n\n' +
    '🕒 Una asesora te responderá dentro del horario de atención (*8:00 a 5:30*). Si escribiste fuera de horario, te responderán al iniciar la jornada.\n\n' +
    'Escribe "regresar" para volver al menú principal.'
  );
}

// Esta función es la que usa index.js
function handleIncomingMessage(from, text) {
  const body = (text || '').trim();
  const normalized = body.toLowerCase();

  // Si escribe "menu" o "menú", siempre mostramos bienvenida
  if (normalized === 'menu' || normalized === 'menú') {
    return bienvenidaMessage();
  }

  // Igual que en el split-based-on del JSON: si es 1–5 → estado, si no → Bienvenida
  switch (normalized) {
    case '1':
      return pedidoCodigoLiveMessage();
    case '2':
      return preguntasFrecuentesMessage();
    case '3':
      return seguimientoPedidoMessage();
    case '4':
      return infoTiendaMessage();
    case '5':
      return hablarAsesoraMessage();
    default:
      // Comportamiento de "noMatch" → Bienvenida
      return bienvenidaMessage();
  }
}

module.exports = { handleIncomingMessage };
