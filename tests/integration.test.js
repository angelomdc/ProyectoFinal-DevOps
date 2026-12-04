const request = require('supertest');
const { createApp } = require('../src/app');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

describe('Pruebas adicionales de integracion', () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  afterEach(() => {
    app.locals.db.close();
  });

  test('GET devuelve una lista inicialmente vacia', async () => {
    const r = await request(app).get('/api/tareas');
    expect(r.status).toBe(200);
    expect(r.body).toEqual([]);
  });

  test('Crear y consultar una tarea', async () => {
    await request(app).post('/api/tareas').send({
      titulo: 'Proyecto DevOps'
    });

    const r = await request(app).get('/api/tareas');
    expect(r.body).toHaveLength(1);
    expect(r.body[0].titulo).toBe('Proyecto DevOps');
  });

  test('Rechazar titulos demasiado largos', async () => {
    const r = await request(app).post('/api/tareas').send({
      titulo: 'a'.repeat(201)
    });

    expect(r.status).toBe(400);
  });

  test('Eliminar una tarea existente', async () => {
    await request(app).post('/api/tareas').send({
      titulo: 'Eliminar tarea'
    });

    const r = await request(app).delete('/api/tareas/1');
    expect(r.status).toBe(200);

    const lista = await request(app).get('/api/tareas');
    expect(lista.body).toHaveLength(0);
  });

  test('Eliminar una tarea inexistente', async () => {
    const r = await request(app).delete('/api/tareas/999');
    expect(r.status).toBe(404);
  });

  test('Endpoint de Prometheus disponible', async () => {
    const r = await request(app).get('/prometheus');
    expect(r.status).toBe(200);
    expect(r.text).toContain('http_requests_total');
    expect(r.text).toContain('http_errors_total');
  });

  test('Rechazar JSON invalido', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .set('Content-Type', 'application/json')
      .send('{');

    expect(r.status).toBe(400);
  });

  test('Persistencia de SQLite entre reinicios', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'devops-'));
    const dbPath = path.join(dir, 'test.db');

    let primera;
    let segunda;

    try {
      primera = createApp({ dbPath });

      await request(primera).post('/api/tareas').send({
        titulo: 'Tarea persistente'
      });

      primera.locals.db.close();
      primera = null;

      segunda = createApp({ dbPath });

      const r = await request(segunda).get('/api/tareas');
      expect(r.body[0].titulo).toBe('Tarea persistente');
    } finally {
      if (primera) primera.locals.db.close();
      if (segunda) segunda.locals.db.close();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('Validaciones adicionales', () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  afterEach(() => {
    app.locals.db.close();
  });

  test('Rechazar titulo numerico', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .send({ titulo: 123 });

    expect(r.status).toBe(400);
  });

  test('Rechazar titulo compuesto por espacios', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .send({ titulo: '   ' });

    expect(r.status).toBe(400);
  });

  test('Completar y reabrir una tarea', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Prueba de reapertura' });

    await request(app).patch('/api/tareas/1');

    const r = await request(app).patch('/api/tareas/1');

    expect(r.status).toBe(200);
    expect(r.body.completada).toBe(false);
  });
});
