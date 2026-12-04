const { createApp } = require('./app');

const PORT = process.env.PORT || 3000;
const app = createApp({
  dbPath: process.env.DB_PATH || 'data/tareas.db'
});

const server = app.listen(PORT, () => {
  console.log(JSON.stringify({
    nivel: 'info',
    mensaje: `Servidor escuchando en http://localhost:${PORT}`
  }));
});

function shutdown() {
  server.close(() => {
    app.locals.db.close();
    process.exit(0);
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
