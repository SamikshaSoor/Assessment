const express = require('express');
const router = express.Router();

const {
  createGRN,
  getGRNs,
  getGRNById,
  confirmGRN
} = require('../controllers/goodsReceipt.controller');

router.post('/', createGRN);
router.get('/', getGRNs);
router.get('/:id', getGRNById);

module.exports = router;
