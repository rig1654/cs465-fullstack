var express = require('express');
var router = express.Router();
var ctrl = require('../controllers/news');

router.get('/', ctrl.newsPage);

module.exports = router;