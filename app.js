const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import routers
const peliculasRouter = require('./routes/PeliculasRouter');
const funcionesRouter = require('./routes/FuncionesRouter');
const salasRouter = require('./routes/SalasRouter');
const metodosPagoRouter = require('./routes/MetodosPagoRouter');

// Use routers
app.use('/peliculas', peliculasRouter);
app.use('/funciones', funcionesRouter);
app.use('/salas', salasRouter);
app.use('/metodospago', metodosPagoRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});