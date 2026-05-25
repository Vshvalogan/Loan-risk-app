const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { addCustomer, getCustomers, getCustomer, deleteCustomer } = require('../controllers/customerController');

router.post(
  '/:batchId/customers',
  upload.fields([
    { name: 'bankStatement', maxCount: 1 },
    { name: 'cibilReport', maxCount: 1 },
  ]),
  addCustomer
);

router.get('/:batchId/customers', getCustomers);
router.get('/:batchId/customers/:customerId', getCustomer);
router.delete('/:batchId/customers/:customerId', deleteCustomer);

module.exports = router;