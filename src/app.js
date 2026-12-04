const express = require('express');
const path = require('path');
const { createDatabase } = require('./database');
const client = require('prom-client');

function createApp(options = {}) {
  const app = express();
  const db = createDatabase(options.dbPath || ':memory:');
  const inicio = Date.now();

  const metricas = {
    solicitudes: 0,
    errores: 0
  };

  const registry = new client.Registry();

  const solicitudes = new client.Counter({
    name: 'http_requests_total',
    help: 'Total HTTP requests',
    registers: [registry]
  });

  const errores = new client.Counter({
    name: 'http_errors_total',
    help: 'Total HTTP server errors',
    registers: [registry]
  });

  app.locals.db = db;

  app.use((req, res, next) => {
    metricas.solicitudes++;
    solicitudes.inc();
    const t0 = Date.now();

    res.on('finish', () => {
      if (res.statusCode >= 500) {
        metricas.errores++;
        errores.inc();
      }

      if (process.env.NODE_ENV !== 'test') {
        console.log(JSON.stringify({
          timestamp: new Date().toISOString(),
          nivel: res.statusCode >= 500 ? 'error' : 'info',
          metodo: req.method,
          ruta: req.path,
          estado: res.statusCode,
          ms: Date.now() - t0
        }));
      }
    });

    next();
  });

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const convertir = tarea => ({
    ...tarea,
    completada: Boolean(tarea.completada)
  });

  app.get('/health', (req, res) => {
    db.prepare('SELECT 1').get();
    res.json({ estado: 'ok' });
  });

  app.get('/metrics', (req, res) => {
    res.json({
      solicitudes: metricas.solicitudes,
      errores: metricas.errores,
      tareas: db.prepare('SELECT COUNT(*) AS total FROM tareas').get().total,
      segundosActivo: Math.round((Date.now() - inicio) / 1000)
    });
  });

  app.get('/prometheus', async (req, res, next) => {
    try {
      res.set('Content-Type', registry.contentType);
      res.send(await registry.metrics());
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/tareas', (req, res) => {
    const tareas = db.prepare('SELECT * FROM tareas ORDER BY id').all();
    res.json(tareas.map(convertir));
  });

  app.post('/api/tareas', (req, res) => {
    const titulo = typeof req.body?.titulo === 'string'
      ? req.body.titulo.trim()
      : '';

    if (!titulo || titulo.length > 200) {
      return res.status(400).json({
        error: 'El titulo debe contener entre 1 y 200 caracteres'
      });
    }

    const resultado = db.prepare(
      'INSERT INTO tareas (titulo) VALUES (?)'
    ).run(titulo);

    const tarea = db.prepare(
      'SELECT * FROM tareas WHERE id = ?'
    ).get(resultado.lastInsertRowid);

    res.status(201).json(convertir(tarea));
  });

  app.patch('/api/tareas/:id', (req, res) => {
    const tarea = db.prepare(
      'SELECT * FROM tareas WHERE id = ?'
    ).get(Number(req.params.id));

    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    db.prepare(
      'UPDATE tareas SET completada = ? WHERE id = ?'
    ).run(tarea.completada ? 0 : 1, tarea.id);

    res.json(convertir(
      db.prepare('SELECT * FROM tareas WHERE id = ?').get(tarea.id)
    ));
  });

  app.delete('/api/tareas/:id', (req, res) => {
    const resultado = db.prepare(
      'DELETE FROM tareas WHERE id = ?'
    ).run(Number(req.params.id));

    if (!resultado.changes) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json({ mensaje: 'Tarea eliminada' });
  });

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    if (process.env.NODE_ENV !== 'test') {
      console.error(JSON.stringify({
        nivel: 'error',
        mensaje: err.message
      }));
    }

    res.status(err.status === 400 ? 400 : 500).json({
      error: err.status === 400 ? 'Solicitud invalida' : 'Error interno'
    });
  });

  return app;
}

module.exports = { createApp };
