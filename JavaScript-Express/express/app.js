var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const opiskelijatRouter = require('./routes/opiskelijat');
const opintojaksotRouter = require('./routes/opintojaksot');
const arvioinnitRouter = require('./routes/arvioinnit');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/opiskelijat', opiskelijatRouter);
app.use('/opintojaksot', opintojaksotRouter);
app.use('/arvioinnit', arvioinnitRouter);
app.use('/', indexRouter);
app.use('/users', usersRouter);


module.exports = app;
