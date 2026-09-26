const express = require('express');
const mythologicalObjects = require('./mythologicalObjects');
const meta = require('./meta');
const router = express.Router();
router.use('/mythological-objects', mythologicalObjects);
router.use('/meta', meta);
module.exports = router;
