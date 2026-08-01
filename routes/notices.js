const express = require('express');
const router = express.Router();
const { getActiveNotices, createNotice, deleteNotice } = require('../controllers/noticeController');

router.get('/', getActiveNotices);
router.post('/', createNotice);
router.delete('/:id', deleteNotice);

module.exports = router;
