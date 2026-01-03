const pool = require('../db/pool');
const { body, validationResult } = require('express-validator');

function imgUrl(req, filename) {
  if (!filename) return '';
  return `${req.protocol}://${req.get('host')}/uploads/phones/${filename}`;
}

async function listPhones(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, brand, price, storage, ram, battery, description, image_filename AS image_filename FROM phones ORDER BY id DESC'
    );
    return res.json(rows.map((r) => ({
      id: r.id,
      name: r.name,
      brand: r.brand,
      price: r.price,
      storage: r.storage,
      ram: r.ram,
      battery: r.battery,
      description: r.description,
      image: r.image_filename,
      img: imgUrl(req, r.image_filename)
    })));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

const phoneValidators = [
  body('name').isString().isLength({ min: 1 }).trim(),
  body('brand').optional().isString().trim(),
  body('price').optional().isFloat({ min: 0 }),
  body('storage').optional().isString().trim(),
  body('ram').optional().isString().trim(),
  body('battery').optional().isString().trim(),
  body('description').optional().isString().trim(),
];

async function createPhone(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Invalid input', errors: errors.array() });
  }

  const { name, brand = '', price = 0, storage = '', ram = '', battery = '', description = '' } = req.body;
  const image_filename = req.file ? req.file.filename : null;

  try {
    const [result] = await pool.query(
      'INSERT INTO phones (name, brand, price, storage, ram, battery, description, image_filename) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, brand, price, storage, ram, battery, description, image_filename]
    );
    return res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function updatePhone(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Invalid input', errors: errors.array() });
  }

  const id = req.params.id;
  const { name, brand = '', price = 0, storage = '', ram = '', battery = '', description = '' } = req.body;
  const newImage = req.file ? req.file.filename : null;

  try {
    const [rows] = await pool.query('SELECT image_filename FROM phones WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });

    const image_filename = newImage || rows[0].image_filename;

    await pool.query(
      'UPDATE phones SET name=?, brand=?, price=?, storage=?, ram=?, battery=?, description=?, image_filename=? WHERE id=?',
      [name, brand, price, storage, ram, battery, description, image_filename, id]
    );

    return res.json({ message: 'Updated' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function deletePhone(req, res) {
  const id = req.params.id;
  try {
    const [result] = await pool.query('DELETE FROM phones WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  listPhones,
  phoneValidators,
  createPhone,
  updatePhone,
  deletePhone,
};
