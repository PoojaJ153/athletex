const Message = require('../models/Message');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Generate deterministic conversation ID for two users
const getConversationId = (u1, u2) => {
  return [u1.toString(), u2.toString()].sort().join('_');
};

// @desc    Get all conversations for logged in user
// @route   GET /api/messages/conversations
// @access  Private
const getConversations = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;

    // Find all messages involving current user
    const messages = await Message.find({
      $or: [{ sender: currentUserId }, { receiver: currentUserId }],
    })
      .populate('sender', 'name role profileImage isVerified')
      .populate('receiver', 'name role profileImage isVerified')
      .sort({ createdAt: -1 });

    const conversationMap = new Map();

    messages.forEach((msg) => {
      const convId = msg.conversationId;
      if (!conversationMap.has(convId)) {
        const otherUser =
          msg.sender._id.toString() === currentUserId.toString()
            ? msg.receiver
            : msg.sender;

        conversationMap.set(convId, {
          conversationId: convId,
          otherUser,
          lastMessage: msg.message,
          lastMessageDate: msg.createdAt,
          unreadCount: 0,
        });
      }

      if (
        msg.receiver._id.toString() === currentUserId.toString() &&
        !msg.read
      ) {
        const conv = conversationMap.get(convId);
        conv.unreadCount += 1;
      }
    });

    const conversations = Array.from(conversationMap.values());
    res.json({ success: true, count: conversations.length, data: conversations });
  } catch (error) {
    next(error);
  }
};

// @desc    Get message history with a specific user
// @route   GET /api/messages/:targetUserId
// @access  Private
const getMessagesWithUser = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;
    const targetUserId = req.params.targetUserId;

    const convId = getConversationId(currentUserId, targetUserId);

    const messages = await Message.find({ conversationId: convId })
      .populate('sender', 'name role profileImage')
      .populate('receiver', 'name role profileImage')
      .sort({ createdAt: 1 });

    // Mark unread messages sent by target user as read
    await Message.updateMany(
      { conversationId: convId, receiver: currentUserId, read: false },
      { $set: { read: true } }
    );

    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message to user
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res, next) => {
  try {
    const { receiverId, message } = req.body;

    if (!receiverId || !message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Recipient and non-empty message are required' });
    }

    const currentUserId = req.user._id;
    const convId = getConversationId(currentUserId, receiverId);

    const newMsg = await Message.create({
      sender: currentUserId,
      receiver: receiverId,
      conversationId: convId,
      message: message.trim(),
    });

    const populatedMsg = await Message.findById(newMsg._id)
      .populate('sender', 'name role profileImage isVerified')
      .populate('receiver', 'name role profileImage isVerified');

    // Notify receiver
    await Notification.create({
      recipient: receiverId,
      sender: currentUserId,
      type: 'message',
      message: `${req.user.name}: "${message.substring(0, 30)}..."`,
      relatedId: currentUserId.toString(),
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: populatedMsg,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark conversation as read
// @route   PUT /api/messages/read/:targetUserId
// @access  Private
const markConversationAsRead = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;
    const targetUserId = req.params.targetUserId;
    const convId = getConversationId(currentUserId, targetUserId);

    await Message.updateMany(
      { conversationId: convId, receiver: currentUserId, read: false },
      { $set: { read: true } }
    );

    res.json({ success: true, message: 'Messages marked as read' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getConversations,
  getMessagesWithUser,
  sendMessage,
  markConversationAsRead,
};
