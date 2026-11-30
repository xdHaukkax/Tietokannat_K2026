
var express = require('express');
var router = express.Router();

// Middleware function
router.use(function(req, res, next) {
    console.log('Middleware executed:', req.method, req.url);
    next();
});

// 1. GET method
router.get('/', function(req, res) {
    res.send('GET method works!');
});

// 2. GET method with one parameter
router.get('/:id', function(req, res) {
    res.send('Book ID: ' + req.params.id);
});

// 3. GET method with two parameters
router.get('/:id/:name', function(req, res) {
    res.send('Book ID: ' + req.params.id +
             ', Book name: ' + req.params.name);
});

// 4. POST method
router.post('/', function(req, res) {
    res.json({
        message: 'POST method works!',
        data: req.body
    });
});

module.exports = router;
