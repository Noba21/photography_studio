/**
 * Gallery controller: CRUD for gallery photos.
 */
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/db.js';

export const list = async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT id, title, image_url, created_at FROM gallery ORDER BY created_at DESC'
  );
  res.status(200).json({ success: true, data: rows });
};

export const getOne = async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.execute('SELECT id, title, image_url, created_at FROM gallery WHERE id = ?', [
    id,
  ]);
  const row = rows[0];
  if (!row) {
    const err = new Error('Gallery photo not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const create = async (req, res) => {
  const { title, image_url } = req.body || {};
  if (!image_url || typeof image_url !== 'string' || !image_url.trim()) {
    const err = new Error('image_url is required.');
    err.statusCode = 400;
    throw err;
  }
  const id = uuidv4();
  await pool.execute('INSERT INTO gallery (id, title, image_url) VALUES (?, ?, ?)', [
    id,
    title ? title.trim() : null,
    image_url.trim(),
  ]);
  const [rows] = await pool.execute('SELECT id, title, image_url, created_at FROM gallery WHERE id = ?', [id]);
  res.status(201).json({ success: true, data: rows[0] });
};

export const update = async (req, res) => {
  const { id } = req.params;
  const { title, image_url } = req.body || {};
  await pool.execute(
    `UPDATE gallery
     SET title = COALESCE(?, title),
         image_url = COALESCE(?, image_url)
     WHERE id = ?`,
    [
      title !== undefined ? title?.trim() ?? null : null,
      image_url !== undefined ? image_url?.trim() ?? null : null,
      id,
    ]
  );
  const [rows] = await pool.execute('SELECT id, title, image_url, created_at FROM gallery WHERE id = ?', [id]);
  const row = rows[0];
  if (!row) {
    const err = new Error('Gallery photo not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const remove = async (req, res) => {
  const { id } = req.params;
  const [result] = await pool.execute('DELETE FROM gallery WHERE id = ?', [id]);
  if (result.affectedRows === 0) {
    const err = new Error('Gallery photo not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, message: 'Deleted.' });
};
