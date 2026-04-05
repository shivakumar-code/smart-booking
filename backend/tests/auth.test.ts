import request from 'supertest';
import app from '../src/server'; // Adjust the path as necessary
import { User } from '../src/models/user.model';
import { AuthService } from '../src/services/auth.service';

describe('Authentication Routes', () => {
    beforeAll(async () => {
        await User.deleteMany({}); // Clear the user collection before tests
    });

    afterAll(async () => {
        await User.deleteMany({}); // Clean up after tests
    });

    it('should register a new user', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                email: 'testuser@example.com',
                password: 'Password123'
            });
        
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('token');
    });

    it('should login an existing user', async () => {
        await AuthService.createUser({
            username: 'testuser',
            email: 'testuser@example.com',
            password: 'Password123'
        });

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'testuser@example.com',
                password: 'Password123'
            });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    it('should return error for invalid login', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'testuser@example.com',
                password: 'WrongPassword'
            });

        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('message', 'Invalid credentials');
    });

    it('should initiate password recovery', async () => {
        const response = await request(app)
            .post('/api/auth/recover')
            .send({
                email: 'testuser@example.com'
            });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', 'Recovery email sent');
    });
});