const express = require('express');
const router = express.Router();
const db = require('../db/database');

// CREATE CUSTOMER
router.post('/', (req, res) => {
  const { first_name, last_name, phone, city, state, pincode } = req.body;

  if (!first_name || !last_name || phone.length !== 10) {
    return res.status(400).json({ message: 'Invalid input' });
  }

  db.run(
    `INSERT INTO customers VALUES (NULL,?,?,?,?,?,?)`,
    [first_name, last_name, phone, city, state, pincode],
    function () {
      res.json({ message: 'Customer created', id: this.lastID });
    }
  );
});

// GET ALL CUSTOMERS (FILTER)
router.get('/', (req, res) => {
  const { city = '', state = '', pincode = '' } = req.query;

  db.all(
    `SELECT * FROM customers
     WHERE city LIKE ? AND state LIKE ? AND pincode LIKE ?`,
    [`%${city}%`, `%${state}%`, `%${pincode}%`],
    (err, rows) => res.json(rows)
  );
});

// GET CUSTOMER BY ID
router.get('/:id', (req, res) => {
  db.get(
    `SELECT * FROM customers WHERE id=?`,
    [req.params.id],
    (err, row) => res.json(row)
  );
});

// UPDATE CUSTOMER
router.put('/:id', (req, res) => {
  const { first_name, last_name, phone } = req.body;

  db.run(
    `UPDATE customers SET first_name=?, last_name=?, phone=? WHERE id=?`,
    [first_name, last_name, phone, req.params.id],
    () => res.json({ message: 'Customer updated' })
  );
});

// DELETE CUSTOMER
router.delete('/:id', (req, res) => {
  db.run(
    `DELETE FROM customers WHERE id=?`,
    [req.params.id],
    () => res.json({ message: 'Customer deleted' })
  );
});

module.exports = router;
