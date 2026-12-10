const request = require('supertest');
const app = require('./app');

describe('Test the musicals service', () => {
    test('GET /musicals/list succeeds', () => {
        return request(app)
	    .get('/musicals/list')
	    .expect(200);
    });

    test('GET /musicals/list returns JSON', () => {
        return request(app)
	    .get('/musicals/list')
	    .expect('Content-type', /json/);
    });

    test('GET /musicals/list includes Hamilton', () => {
        return request(app)
	    .get('/musicals/list')
	    .expect(/Hamilton/);
    });

    test('GET /musicals/1 succeeds', () => {
        return request(app)
	    .get('/musicals/1')
	    .expect(200);
    });

    test('GET /musicals/1 returns JSON', () => {
        return request(app)
	    .get('/musicals/1')
	    .expect('Content-type', /json/);
    });

    test('GET /musicals/1 includes Hamilton', () => {
        return request(app)
	    .get('/musicals/1')
	    .expect(/Hamilton/);
    });

    test('POST /musicals/new succeeds', () => {
        const params = {'title': 'Testing times at the opera house', length:'70000000'};
        return request(app)
        .post('/musicals/new')
        .send(params)
	    .expect(200);
    });
});