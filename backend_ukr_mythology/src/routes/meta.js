const express = require('express');
const { Category, Region, Source } = require('../models');
const router = express.Router();

router.get('/categories', async (req, res, next) => {
  try { res.json(await Category.findAll({ order: [['name', 'ASC']] })); } catch (e) { next(e); }
});
router.get('/regions', async (req, res, next) => {
  try { res.json(await Region.findAll({ order: [['name', 'ASC']] })); } catch (e) { next(e); }
});
router.get('/sources', async (req, res, next) => {
  try { res.json(await Source.findAll({ order: [['title', 'ASC']] })); } catch (e) { next(e); }
});
module.exports = router;
