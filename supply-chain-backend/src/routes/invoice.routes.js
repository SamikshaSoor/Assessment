const express = require('express');
const router = express.Router();
const controller = require('../controllers/invoice.controller');

router.post('/', controller.createInvoice);
router.get('/:id', controller.getInvoiceById);

module.exports = router;
