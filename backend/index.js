require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');
const doctors = require('./routes/doctors');
const slots = require('./routes/slots');
const appointments = require('./routes/appointments');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/doctors', doctors);
app.use('/api/slots', slots);
app.use('/api/appointments', appointments);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> {
  console.log('Backend running on port', PORT);
});
