/**
 * Contact controller: submit contact form (store in DB).
 */
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/db.js';

export const submit = async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !name.trim()) {
    const err = new Error('Name is required.');
    err.statusCode = 400;
    throw err;
  }
  if (!email || !email.trim()) {
    const err = new Error('Email is required.');
    err.statusCode = 400;
    throw err;
  }
  if (!message || !message.trim()) {
    const err = new Error('Message is required.');
    err.statusCode = 400;
    throw err;
  }

  const id = uuidv4();
  await pool.execute('INSERT INTO contacts (id, name, email, message) VALUES (?, ?, ?, ?)', [
    id,
    name.trim(),
    email.trim(),
    message.trim(),
  ]);
  res.status(200).json({ success: true, message: 'Message received. We will get back to you soon.' });
};
