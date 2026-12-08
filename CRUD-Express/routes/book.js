const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// GET: Get all books
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM book');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET: Get one book
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM book WHERE id_book = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST: Add a new book
router.post('/', async (req, res) => {
    try {
        const { name, author, isbn } = req.body;

        const [result] = await db.query(
            'INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)',
            [name, author, isbn]
        );

        res.status(201).json({
            message: 'Book added successfully',
            id_book: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Update a book
router.put('/:id', async (req, res) => {
    try {
        const { name, author, isbn } = req.body;

        const [result] = await db.query(
            'UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?',
            [name, author, isbn, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json({ message: 'Book updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Delete a book
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.query(
            'DELETE FROM book WHERE id_book = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
