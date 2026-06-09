import { afterAll, beforeAll, describe, expect, it } from '@jest/globals';
import mongoose from 'mongoose';
import request from 'supertest';
import * as db from '../config/db';
import app from '../expressApp';

const distinctiveKeyword = `SUPER_SECRET_JEST_${Date.now()}`;

beforeAll(async () => {
  await db.connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Notes Filter API Tests', () => {
  it('should seed a note, search for its distinctive keyword, and return it', async () => {
    // 1. Create user and login to get a token
    const user = { name: 'Filter', email: 'f@f.com', username: `f_${Date.now()}`, password: '123' };
    await request(app).post('/users').send(user);
    const loginRes = await request(app).post('/login').send({ username: user.username, password: user.password });
    const token = loginRes.body.token;

    // 2. Seed a note with the keyword
    await request(app)
      .post('/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        content: `This note contains a very distinctive keyword: ${distinctiveKeyword}`,
        author: { name: 'Filter', email: 'f@f.com' }
      });

    // 3. Test the filter route
    const filterRes = await request(app).get(`/notes/filter?query=${distinctiveKeyword}`);
    expect(filterRes.status).toBe(200);
    expect(Array.isArray(filterRes.body)).toBe(true);
    expect(filterRes.body.length).toBeGreaterThan(0);
    expect(filterRes.body[0].content).toContain(distinctiveKeyword);
  });

  it('should return 400 when query parameter is missing', async () => {
    const res = await request(app).get('/notes/filter');
    expect(res.status).toBe(400);
  });
});