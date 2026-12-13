
var express = require('express');
var router = express.Router();
var mysql = require('mysql2');
var bcrypt = require('bcryptjs');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: 'opintorekisteri'
});

router.post('/add', async function(req, res) {
    try {
        const { username, fname, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = 'INSERT INTO user (username, fname, password) VALUES (?, ?, ?)';

        connection.query(sql, [username, fname, hashedPassword], function(err) {
            if (err) {
                return res.status(500).send(err.message);
            }

            res.send('Käyttäjä lisätty onnistuneesti!');
        });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.get('/', function(req, res) {
    connection.query('SELECT * FROM user', function(err, results) {
        if (err) {
            return res.status(500).send(err.message);
        }

        res.json(results);
    });
});

module.exports = router;
