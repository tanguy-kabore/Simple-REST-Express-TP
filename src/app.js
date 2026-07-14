const express = require('express');
const bonjourRoutes = require('./routes/bonjour.routes');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Déclaration des routes (respect du principe REST : ressource /bonjour)
app.use('/api/bonjour', bonjourRoutes);

module.exports = app;
