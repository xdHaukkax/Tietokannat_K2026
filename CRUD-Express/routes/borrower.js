const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// GET: Get all borrowers
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM borrower');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET: Get one borrower
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM borrower WHERE id_borrower = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Borrower not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST: Add borrower
router.post('/', async (req, res) => {
    try {
        const { fname, lname, streetaddress } = req.body;

        const [result] = await db.query(
            'INSERT INTO borrower (fname, lname, streetaddress) VALUES (?, ?, ?)',
            [fname, lname, streetaddress]
        );

        res.status(201).json({
            message: 'Borrower added successfully',
            id_borrower: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Update borrower
router.put('/:id', async (req, res) => {
    try {
        const { fname, lname, streetaddress } = req.body;

        const [result] = await db.query(
            'UPDATE borrower SET fname = ?, lname = ?, streetaddress = ? WHERE id_borrower = ?',
            [fname, lname, streetaddress, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Borrower not found' });
        }

        res.json({ message: 'Borrower updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Delete borrower
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.query(
            'DELETE FROM borrower WHERE id_borrower = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Borrower not found' });
        }

        res.json({ message: 'Borrower deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
