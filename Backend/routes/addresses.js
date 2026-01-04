const express = require('express');
const router = express.Router();
const db = require('../db/database');

// ADD ADDRESS
router.post('/:customerId', (req, res) => {
  const { address_line, city, state, pincode } = req.body;

  db.run(
    `INSERT INTO addresses VALUES (NULL,?,?,?,?,?)`,
    [req.params.customerId, address_line, city, state, pincode],
    () => res.json({ message: 'Address added' })
  );
});

// GET ADDRESSES
router.get('/:customerId', (req, res) => {
  db.all(
    `SELECT * FROM addresses WHERE customer_id=?`,
    [req.params.customerId],
    (err, rows) => res.json(rows)
  );
});

// UPDATE ADDRESS
router.put('/edit/:id', (req, res) => {
  const { address_line, city, state, pincode } = req.body;

  db.run(
    `UPDATE addresses SET address_line=?, city=?, state=?, pincode=? WHERE id=?`,
    [address_line, city, state, pincode, req.params.id],
    () => res.json({ message: 'Address updated' })
  );
});

module.exports = router;
