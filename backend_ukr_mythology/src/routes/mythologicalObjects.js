const express = require('express');
const controller = require('../controllers/mythologicalObjects');
const validate = require('../middleware/validation');
const requireAdminKey = require('../middleware/requireAdminKey');
const { idValidation, createValidation, listValidation } = require('../validators/mythologicalObject');

const router = express.Router();

router.get('/', listValidation, validate, controller.getAll);
router.get('/:id', idValidation, validate, controller.getById);
router.post('/', requireAdminKey, createValidation, validate, controller.create);
router.put('/:id', requireAdminKey, [...idValidation, ...createValidation], validate, controller.update);
router.delete('/:id', requireAdminKey, idValidation, validate, controller.remove);

module.exports = router;
