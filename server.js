require('dotenv').config();

const express = require('express');
const app = express();
const path = require('path');
const port = process.env.APP_PORT || 3000;

//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Serve static files from the "assets" directory
app.use('/assets', express.static(path.join(__dirname, 'assets')));

//EJS settings
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//Routes
const torpekRoutes = require('./routes/torpek.routes');
app.use('/', torpekRoutes);

//Start the server
app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});