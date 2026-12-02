import express from 'express';
import { reset } from 'supertest/lib/cookies.js';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// TODO: Implement the add endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <sum of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/add', function (req, res) {

  const rawA = req.query.a;
  const rawB = req.query.b;

  if (
    typeof rawA !== 'string' || typeof rawB !== 'string' || 
    rawA.trim() === '' || rawB.trim() === ''
  ) {
    // IF a or b is missing, return 400
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {

    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a + b });
 // res.status(501).json({ error: 'Not implemented' });
});

// TODO: Implement the subtract endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a minus b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/subtract', function (req, res) {

  const rawA = req.query.a;
  const rawB = req.query.b;

  if (
    typeof rawA !== 'string' || typeof rawB !== 'string' ||
    rawA.trim() === '' || rawB.trim() === ''
  ) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a - b });
  //res.status(501).json({ error: 'Not implemented' });
});

// TODO: Implement the multiply endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <product of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/multiply', function (req, res) {

    const rawA = req.query.a;
  const rawB = req.query.b;

  if (
    typeof rawA !== 'string' || typeof rawB !== 'string' ||
    rawA.trim() === '' || rawB.trim() === ''
  ) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a * b });
  //res.status(501).json({ error: 'Not implemented' });
});

// TODO: Implement the divide endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a divided by b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
// - If `b` is 0, return 400: { error: 'Division by zero' }
app.get('/api/v1/divide', function (req, res) {

    const rawA = req.query.a;
  const rawB = req.query.b;

  if (
    typeof rawA !== 'string' || typeof rawB !== 'string' ||
    rawA.trim() === '' || rawB.trim() === ''
  ) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  if (b === 0 ) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }

  res.status(200).json({ result: a / b });
  //res.status(501).json({ error: 'Not implemented' });
});
