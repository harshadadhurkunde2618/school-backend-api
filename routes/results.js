const express = require('express');
const router = express.Router();
const { getResultByRoll, upsertResult, listResults } = require('../controllers/resultController');

router.get('/', listResults);
router.get('/:rollNumber', getResultByRoll);
router.post('/', upsertResult);

module.exports = router;
