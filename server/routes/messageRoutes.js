const express = require('express');
const router = express.Router();
const {
  getConversations,
  getMessagesWithUser,
  sendMessage,
  markConversationAsRead,
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/conversations', getConversations);
router.get('/:targetUserId', getMessagesWithUser);
router.post('/', sendMessage);
router.put('/read/:targetUserId', markConversationAsRead);

module.exports = router;
