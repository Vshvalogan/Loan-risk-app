const express = require('express');
const router = express.Router();
const { createBatch, getBatch, analyzeBatch, getAllBatches } = require('../controllers/batchController')

router.get('/', getAllBatches)
router.post('/', createBatch)
router.get('/:batchId', getBatch)
router.post('/:batchId/analyze', analyzeBatch)

module.exports = router;