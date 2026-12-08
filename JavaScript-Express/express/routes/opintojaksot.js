
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    db.query('SELECT * FROM Opintojakso', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM Opintojakso WHERE idOpintojakso = ?',
        [req.params.id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.length === 0) {
                return res.status(404).json({
                    message: 'Opintojaksoa ei löydy'
                });
            }
            res.json(results[0]);
        }
    );
});

router.post('/', (req, res) => {
    const { Nimi, Kurssikoodi } = req.body;

    db.query(
        'INSERT INTO Opintojakso (Nimi, Kurssikoodi) VALUES (?, ?)',
        [Nimi, Kurssikoodi],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: 'Opintojakso lisätty',
                id: result.insertId
            });
        }
    );
});

router.put('/:id', (req, res) => {
    const { Nimi, Kurssikoodi } = req.body;

    db.query(
        'UPDATE Opintojakso SET Nimi = ?, Kurssikoodi = ? WHERE idOpintojakso = ?',
        [Nimi, Kurssikoodi, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Opintojaksoa ei löydy'
                });
            }

            res.json({ message: 'Opintojakso päivitetty' });
        }
    );
});

router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM Opintojakso WHERE idOpintojakso = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Opintojaksoa ei löydy'
                });
            }

            res.json({ message: 'Opintojakso poistettu' });
        }
    );
});

module.exports = router;
