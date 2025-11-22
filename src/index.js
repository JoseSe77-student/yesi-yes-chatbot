require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { MessagingResponse } = require('twilio').twiml;
const { handleIncomingMessage } = require('./flow');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: false })); //Por como Twilio envía los datos.

//Ruta de prueba
app.get('/', (req, res) => {
  res.send('Bot de Yesi Tes arriba!');
});

//Config del Webhook al que se llamará cuando llegue un mensaje.
app.post('/whatsapp', (req, res) => {
  const incomingMsg = (req.body.Body || '').trim();
  const from = req.body.From;

  console.log('Mensaje recibido de:', from, '->', incomingMsg);

  const replyText = handleIncomingMessage(from, incomingMsg);

  const twiml = new MessagingResponse();
  twiml.message(replyText);

  res.type('text/xml');
  res.send(twiml.toString());
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});