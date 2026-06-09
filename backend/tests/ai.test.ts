import { afterAll, beforeAll, describe, expect, it, jest } from '@jest/globals';
import mongoose from 'mongoose';
import request from 'supertest';
import * as db from '../config/db';
import app from '../expressApp';

jest.setTimeout(150000);

const aiKeyword = `AI_IDENTIFIER_${Date.now()}`;

beforeAll(async () => {
  await db.connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('AI Complete API Tests', () => {
  it('should answer prompt using seeded database knowledge (POST /ai/complete)', async () => {
    // 1. Create user and login
    const user = { name: 'AI User', email: 'ai@ai.com', username: `ai_${Date.now()}`, password: '123' };
    await request(app).post('/users').send(user);
    const loginRes = await request(app).post('/login').send({ username: user.username, password: user.password });
    const token = loginRes.body.token;

    // 2. Seed a note with the distinctive keyword
    await request(app)
      .post('/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        content: `The critical project identifier is ${aiKeyword}.`,
        author: { name: 'AI User', email: 'ai@ai.com' }
      });

    // 3. Ask the AI a question that explicitly includes the exact keyword
    const prompt = `Find the note that contains the exact word ${aiKeyword} and quote it back to me.`;
    
    const aiRes = await request(app)
      .post('/ai/complete')
      .set('Authorization', `Bearer ${token}`)
      .send({ prompt });
    
    expect(aiRes.status).toBe(200);
    expect(aiRes.body).toHaveProperty('text');
    
    // The proof that tool-calling worked: the AI's answer must contain the exact seeded keyword
    expect(aiRes.body.text).toContain(aiKeyword);
  });
});