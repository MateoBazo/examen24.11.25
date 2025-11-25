
const express = require('express');
const router = express.Router();
const ChatController = require('../controllers/chatController');

router.post('/chat', ChatController.chatWithIA);

module.exports = router;
