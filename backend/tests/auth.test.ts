import { afterAll, beforeAll, describe, expect, it } from '@jest/globals';
import mongoose from 'mongoose';
import request from 'supertest';
import * as db from '../config/db';
import app from '../expressApp';

const testUser = {
  name: 'Test User',
  email: `test_${Date.now()}@user.com`,
  username: `user_${Date.now()}`,
  password: 'mySecretPassword'
};

beforeAll(async () => {
  await db.connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Authentication API Tests', () => {
  it('should create a new user (POST /users) and return 201', async () => {
    const res = await request(app).post('/users').send(testUser);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.username).toBe(testUser.username);
  });

  it('should login with valid credentials (POST /login) and return a token', async () => {
    const res = await request(app).post('/login').send({
      username: testUser.username,
      password: testUser.password
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});