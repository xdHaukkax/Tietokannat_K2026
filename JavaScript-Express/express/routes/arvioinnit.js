
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    db.query('SELECT * FROM Arviointi', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM Arviointi WHERE idArviointi = ?',
        [req.params.id],
        (err, results) => {
            if (err) return res.status(500).json(err);

            if (results.length === 0) {
                return res.status(404).json({
                    message: 'Arviointia ei löydy'
                });
            }

            res.json(results[0]);
        }
    );
});

router.post('/', (req, res) => {
    const { idOpiskelija, idOpintojakso, Arvosana, Pvm } = req.body;

    db.query(
        'INSERT INTO Arviointi (idOpiskelija, idOpintojakso, Arvosana, Pvm) VALUES (?, ?, ?, ?)',
        [idOpiskelija, idOpintojakso, Arvosana, Pvm],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: 'Arviointi lisätty',
                id: result.insertId
            });
        }
    );
});

router.put('/:id', (req, res) => {
    const { idOpiskelija, idOpintojakso, Arvosana, Pvm } = req.body;

    db.query(
        'UPDATE Arviointi SET idOpiskelija = ?, idOpintojakso = ?, Arvosana = ?, Pvm = ? WHERE idArviointi = ?',
        [idOpiskelija, idOpintojakso, Arvosana, Pvm, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Arviointia ei löydy'
                });
            }

            res.json({ message: 'Arviointi päivitetty' });
        }
    );
});

router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM Arviointi WHERE idArviointi = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Arviointia ei löydy'
                });
            }

            res.json({ message: 'Arviointi poistettu' });
        }
    );
});


module.exports = router;
