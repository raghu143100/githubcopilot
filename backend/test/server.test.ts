import request from 'supertest';
import { expect } from 'chai';
import { app } from '../src/app';

describe('Backend integration tests', () => {
  it('returns a root welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.status).to.equal(200);
    expect(res.text).to.contain('GROQ Image-to-EPICs Converter backend is ready');
  });

  it('returns health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ status: 'ok' });
  });

  it('rejects missing image upload on generate-epics', async () => {
    const res = await request(app).post('/api/generate-epics');
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('error', 'Image file is required.');
  });

  it('returns 404 for an unknown session ID', async () => {
    const res = await request(app).get('/api/sessions/not-found');
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('error', 'Session not found.');
  });
});
