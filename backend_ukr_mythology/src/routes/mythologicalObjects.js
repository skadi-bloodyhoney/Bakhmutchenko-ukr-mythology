const express = require('express');
const controller = require('../controllers/mythologicalObjects');
const validate = require('../middleware/validation');
const { idValidation, createValidation } = require('../validators/mythologicalObject');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', idValidation, validate, controller.getById);
router.post('/', createValidation, validate, controller.create);
router.put('/:id', [...idValidation, ...createValidation], validate, controller.update);
router.delete('/:id', idValidation, validate, controller.remove);

module.exports = router;
