import { afterAll, beforeAll, describe, expect, it, jest } from '@jest/globals';
import mongoose from 'mongoose';
import request from 'supertest';
import * as db from '../config/db';
import app from '../expressApp';

jest.setTimeout(30000);

let testNoteId = ''; 
let token = ''; 

beforeAll(async () => {
  await db.connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Notes CRUD API Tests', () => {
  it('should setup a user and get auth token', async () => {
    const user = { name: 'CRUD User', email: 'crud@test.com', username: `crud_${Date.now()}`, password: '123' };
    await request(app).post('/users').send(user);
    const loginRes = await request(app).post('/login').send({ username: user.username, password: user.password });
    token = loginRes.body.token;
    expect(token).toBeDefined();
  });

  it('should create a new note (POST)', async () => {
    const res = await request(app)
      .post('/notes')
      .set('Authorization', `Bearer ${token}`) 
      .send({
        title: 'Jest Note',
        content: 'Test content',
        author: { name: 'Tester', email: 'test@bgu.ac.il' }
      });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('_id');
    testNoteId = res.body._id;
  });

  it('should get notes (GET) and return X-Total-Count header', async () => {
    const res = await request(app).get('/notes?_page=1');
    expect(res.status).toBe(200);
    expect(res.headers).toHaveProperty('x-total-count');
  });

  it('should update the note (PUT)', async () => {
    const res = await request(app)
      .put(`/notes/${testNoteId}`)
      .set('Authorization', `Bearer ${token}`) 
      .send({
        title: 'Updated Jest Note',
        content: 'Test content',
        author: { name: 'Tester', email: 'test@bgu.ac.il' }
      });
    expect(res.status).toBe(200);
  });

  it('should delete the note (DELETE)', async () => {
    const res = await request(app)
      .delete(`/notes/${testNoteId}`)
      .set('Authorization', `Bearer ${token}`); 
    expect(res.status).toBe(204);
  });
});