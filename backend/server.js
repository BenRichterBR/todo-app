//import required dependencies and modules
const express = require('express');
const server = express();
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config({ path: './variables.env' });
const { connectDB } = require('./db');
const cors = require('cors');

//import routes
const loginRoute = require('./routes/loginRoute');
const userDashboardRoute = require('./routes/secure/userDashboardRoute');
const registerRoute = require('./routes/registerRoute');

//connect to database
connectDB(process.env.MONGO_DB);

//define allowances for bodyParser
server.use(bodyParser.urlencoded({ extended: true }));
server.use(bodyParser.json());
server.use(express.json());

//define usage of cors
server.use(cors());

//define routes
loginRoute(server);
userDashboardRoute(server);
registerRoute(server)

//start server
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});