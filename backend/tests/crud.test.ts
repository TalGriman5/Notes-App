import { afterAll, beforeAll, describe, expect, it, jest } from '@jest/globals';
import mongoose from 'mongoose';
import request from 'supertest';
import * as db from '../config/db';
import app from '../expressApp';

jest.setTimeout(30000);

let testNoteId = ''; 

beforeAll(async () => {
  // connect to db before tests run
  await db.connectDB();
});

afterAll(async () => {
  // close db connection after tests finish
  await mongoose.connection.close();
});

describe('Notes CRUD API Tests', () => {
  it('should create a new note (POST)', async () => {
    const res = await request(app).post('/notes').send({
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
    const res = await request(app).put(`/notes/${testNoteId}`).send({
      title: 'Updated Jest Note',
      content: 'Test content',
      author: { name: 'Tester', email: 'test@bgu.ac.il' }
    });
    expect(res.status).toBe(200);
  });

  it('should delete the note (DELETE)', async () => {
    const res = await request(app).delete(`/notes/${testNoteId}`);
    expect(res.status).toBe(204);
  });
});