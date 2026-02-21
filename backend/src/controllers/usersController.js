import pool from '../config/db.js';

export const listUsers = async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT id, email, role, created_at FROM users ORDER BY created_at DESC'
  );
  res.status(200).json({ success: true, data: rows });
};

export const updateRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body || {};
  if (!['admin', 'client'].includes(role)) {
    const err = new Error('Role must be admin or client.');
    err.statusCode = 400;
    throw err;
  }
  await pool.execute('UPDATE users SET role = ? WHERE id = ?', [role, id]);
  const [rows] = await pool.execute(
    'SELECT id, email, role, created_at FROM users WHERE id = ?',
    [id]
  );
  const row = rows[0];
  if (!row) {
    const err = new Error('User not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

