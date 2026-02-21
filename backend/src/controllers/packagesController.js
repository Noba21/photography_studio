/**
 * Packages controller: CRUD for pricing packages.
 */
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/db.js';

export const list = async (req, res) => {
  const [rows] = await pool.execute('SELECT id, name, price, description, created_at FROM packages ORDER BY price ASC');
  res.status(200).json({ success: true, data: rows });
};

export const getOne = async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.execute('SELECT id, name, price, description, created_at FROM packages WHERE id = ?', [id]);
  const row = rows[0];
  if (!row) {
    const err = new Error('Package not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const create = async (req, res) => {
  const { name, price, description } = req.body || {};
  if (!name || !name.trim()) {
    const err = new Error('name is required.');
    err.statusCode = 400;
    throw err;
  }
  const priceNum = Number(price);
  if (Number.isNaN(priceNum) || priceNum < 0) {
    const err = new Error('Valid price is required.');
    err.statusCode = 400;
    throw err;
  }
  const id = uuidv4();
  await pool.execute('INSERT INTO packages (id, name, price, description) VALUES (?, ?, ?, ?)', [
    id,
    name.trim(),
    priceNum,
    description ? description.trim() : null,
  ]);
  const [rows] = await pool.execute(
    'SELECT id, name, price, description, created_at FROM packages WHERE id = ?',
    [id]
  );
  res.status(201).json({ success: true, data: rows[0] });
};

export const update = async (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body || {};
  const updates = [];
  const values = [];
  if (name !== undefined) {
    updates.push('name = ?');
    values.push(name?.trim() ?? null);
  }
  if (price !== undefined) {
    const priceNum = Number(price);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      const err = new Error('Valid price is required.');
      err.statusCode = 400;
      throw err;
    }
    updates.push('price = ?');
    values.push(priceNum);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description?.trim() ?? null);
  }
  if (updates.length === 0) {
    const [rows] = await pool.execute(
      'SELECT id, name, price, description, created_at FROM packages WHERE id = ?',
      [id]
    );
    const row = rows[0];
    if (!row) {
      const err = new Error('Package not found.');
      err.statusCode = 404;
      throw err;
    }
    return res.status(200).json({ success: true, data: row });
  }
  values.push(id);
  await pool.execute(`UPDATE packages SET ${updates.join(', ')} WHERE id = ?`, values);
  const [rows] = await pool.execute('SELECT id, name, price, description, created_at FROM packages WHERE id = ?', [id]);
  const row = rows[0];
  if (!row) {
    const err = new Error('Package not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const remove = async (req, res) => {
  const { id } = req.params;
  const [result] = await pool.execute('DELETE FROM packages WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    const err = new Error('Package not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, message: 'Deleted.' });
};
