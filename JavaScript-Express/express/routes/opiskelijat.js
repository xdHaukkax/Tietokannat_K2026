
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    db.query('SELECT * FROM Opiskelija', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM Opiskelija WHERE idOpiskelija = ?',
        [req.params.id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.length === 0) {
                return res.status(404).json({ message: 'Opiskelijaa ei löydy' });
            }
            res.json(results[0]);
        }
    );
});


router.post('/', (req, res) => {
    const { Etunimi, Sukunimi } = req.body;

    db.query(
        'INSERT INTO Opiskelija (Etunimi, Sukunimi) VALUES (?, ?)',
        [Etunimi, Sukunimi],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: 'Opiskelija lisätty',
                id: result.insertId
            });
        }
    );
});

router.put('/:id', (req, res) => {
    const { Etunimi, Sukunimi } = req.body;

    db.query(
        'UPDATE Opiskelija SET Etunimi = ?, Sukunimi = ? WHERE idOpiskelija = ?',
        [Etunimi, Sukunimi, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Opiskelijaa ei löydy'
                });
            }

            res.json({
                message: 'Opiskelija päivitetty'
            });
        }
    );
});


router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM Opiskelija WHERE idOpiskelija = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Opiskelijaa ei löydy' });
            }
            res.json({ message: 'Opiskelija poistettu' });
        }
    );
});

module.exports = router;
