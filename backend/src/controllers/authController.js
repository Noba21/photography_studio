/**
 * Auth controller: register + login (email + password → JWT).
 */
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/db.js';

/**
 * POST /api/auth/register
 * Body: { email, password, full_name, phone }
 * Creates a client user.
 */
export const register = async (req, res) => {
  const { email, password, full_name, phone } = req.body || {};
  if (!email || !password) {
    const err = new Error('Email and password are required.');
    err.statusCode = 400;
    throw err;
  }
  if (String(password).length < 6) {
    const err = new Error('Password must be at least 6 characters.');
    err.statusCode = 400;
    throw err;
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const id = uuidv4();
  const hash = await bcrypt.hash(password, 10);

  try {
    await pool.execute(
      'INSERT INTO users (id, email, password, full_name, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
      [id, normalizedEmail, hash, full_name ? String(full_name).trim() : null, phone ? String(phone).trim() : null, 'client']
    );
  } catch (e) {
    // Duplicate email
    if (e.code === 'ER_DUP_ENTRY') {
      const err = new Error('Email already exists.');
      err.statusCode = 400;
      throw err;
    }
    throw e;
  }

  res.status(201).json({ success: true, message: 'Account created. Please log in.' });
};

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
export const login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    const err = new Error('Email and password are required.');
    err.statusCode = 400;
    throw err;
  }

  const [rows] = await pool.execute('SELECT id, email, password, role, full_name, phone FROM users WHERE email = ?', [
    email.trim().toLowerCase(),
  ]);
  const user = rows[0];
  if (!user) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.status(200).json({
    success: true,
    token,
    user: { id: user.id, email: user.email, role: user.role, full_name: user.full_name, phone: user.phone },
  });
};

/**
 * GET /api/auth/me
 * Auth: Bearer token
 */
export const me = async (req, res) => {
  const [rows] = await pool.execute('SELECT id, email, role, full_name, phone, created_at FROM users WHERE id = ?', [
    req.user.id,
  ]);
  const user = rows[0];
  if (!user) {
    const err = new Error('User not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, user });
};

/**
 * PUT /api/auth/profile
 * Auth: Bearer token
 * Body: { email?, password?, full_name?, phone? }
 */
export const updateProfile = async (req, res) => {
  const userId = req.user.id;
  const { email, password, full_name, phone } = req.body || {};
  if (!email && !password && full_name === undefined && phone === undefined) {
    const err = new Error('Nothing to update.');
    err.statusCode = 400;
    throw err;
  }

  const updates = [];
  const values = [];

  if (email !== undefined) {
    updates.push('email = ?');
    values.push(String(email).trim().toLowerCase());
  }
  if (password) {
    if (String(password).length < 6) {
      const err = new Error('Password must be at least 6 characters.');
      err.statusCode = 400;
      throw err;
    }
    const hash = await bcrypt.hash(password, 10);
    updates.push('password = ?');
    values.push(hash);
  }
  if (full_name !== undefined) {
    updates.push('full_name = ?');
    values.push(full_name ? String(full_name).trim() : null);
  }
  if (phone !== undefined) {
    updates.push('phone = ?');
    values.push(phone ? String(phone).trim() : null);
  }

  try {
    values.push(userId);
    await pool.execute(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') {
      const err = new Error('Email already exists.');
      err.statusCode = 400;
      throw err;
    }
    throw e;
  }

  const [rows] = await pool.execute('SELECT id, email, role, full_name, phone, created_at FROM users WHERE id = ?', [
    userId,
  ]);
  const user = rows[0];
  res.status(200).json({ success: true, user });
};
