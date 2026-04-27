const request = require('supertest');
const { createApp } = require('../src/app');

describe('todo API', () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/todos starts empty', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /api/todos creates a todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ title: 'Learn Git' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: 'Learn Git', done: false });
    expect(res.body.id).toBeGreaterThan(0);
  });

  test('POST /api/todos rejects empty title', async () => {
    const res = await request(app).post('/api/todos').send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  test('PATCH /api/todos/:id toggles done', async () => {
    const created = await request(app)
      .post('/api/todos')
      .send({ title: 'Write tests' });
    const res = await request(app)
      .patch(`/api/todos/${created.body.id}`)
      .send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
  });

  test('DELETE /api/todos/:id removes a todo', async () => {
    const created = await request(app)
      .post('/api/todos')
      .send({ title: 'Ship CI' });
    const del = await request(app).delete(`/api/todos/${created.body.id}`);
    expect(del.status).toBe(200);
    const list = await request(app).get('/api/todos');
    expect(list.body).toEqual([]);
  });

  test('PATCH on missing id returns 404', async () => {
    const res = await request(app).patch('/api/todos/999').send({ done: true });
    expect(res.status).toBe(404);
  });
});
