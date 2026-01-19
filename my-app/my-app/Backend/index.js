const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('./db'); // Import db connection
const apiRoutes = require('./routes/api'); // Import API routes

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api', apiRoutes); // Use API routes

app.listen(5000, () => console.log('Server running on port 5000'));
