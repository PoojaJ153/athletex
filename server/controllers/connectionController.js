const Connection = require('../models/Connection');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Send a connection request
// @route   POST /api/connections/request/:targetUserId
// @access  Private
const sendConnectionRequest = async (req, res, next) => {
  try {
    const targetUserId = req.params.targetUserId;

    if (targetUserId === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot connect with yourself' });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'Target user not found' });
    }

    // Check existing connection in both directions
    const existing = await Connection.findOne({
      $or: [
        { sender: req.user._id, receiver: targetUserId },
        { sender: targetUserId, receiver: req.user._id },
      ],
    });

    if (existing) {
      if (existing.status === 'accepted') {
        return res.status(400).json({ success: false, message: 'You are already connected with this user' });
      }
      if (existing.status === 'pending') {
        return res.status(400).json({ success: false, message: 'A connection request is already pending' });
      }
    }

    const connection = await Connection.create({
      sender: req.user._id,
      receiver: targetUserId,
      status: 'pending',
    });

    // Send notification
    await Notification.create({
      recipient: targetUserId,
      sender: req.user._id,
      type: 'connection_request',
      message: `${req.user.name} sent you a connection request`,
      relatedId: connection._id.toString(),
    });

    res.status(201).json({
      success: true,
      message: 'Connection request sent successfully',
      data: connection,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Accept connection request
// @route   PUT /api/connections/:id/accept
// @access  Private
const acceptConnectionRequest = async (req, res, next) => {
  try {
    const connection = await Connection.findById(req.params.id);
    if (!connection) {
      return res.status(404).json({ success: false, message: 'Connection request not found' });
    }

    if (connection.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to accept this request' });
    }

    connection.status = 'accepted';
    await connection.save();

    // Notify sender
    await Notification.create({
      recipient: connection.sender,
      sender: req.user._id,
      type: 'connection_accepted',
      message: `${req.user.name} accepted your connection request`,
      relatedId: connection._id.toString(),
    });

    res.json({ success: true, message: 'Connection accepted', data: connection });
  } catch (error) {
    next(error);
  }
};

// @desc    Reject connection request
// @route   PUT /api/connections/:id/reject
// @access  Private
const rejectConnectionRequest = async (req, res, next) => {
  try {
    const connection = await Connection.findById(req.params.id);
    if (!connection) {
      return res.status(404).json({ success: false, message: 'Connection request not found' });
    }

    if (connection.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to reject this request' });
    }

    connection.status = 'rejected';
    await connection.save();

    res.json({ success: true, message: 'Connection rejected', data: connection });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove or Cancel connection
// @route   DELETE /api/connections/:id
// @access  Private
const removeConnection = async (req, res, next) => {
  try {
    const connection = await Connection.findById(req.params.id);
    if (!connection) {
      return res.status(404).json({ success: false, message: 'Connection not found' });
    }

    const userIdStr = req.user._id.toString();
    if (connection.sender.toString() !== userIdStr && connection.receiver.toString() !== userIdStr) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this connection' });
    }

    await Connection.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Connection removed successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get accepted connections for current user
// @route   GET /api/connections/my
// @access  Private
const getMyConnections = async (req, res, next) => {
  try {
    const connections = await Connection.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
      status: 'accepted',
    })
      .populate('sender', 'name role profileImage location isVerified headline')
      .populate('receiver', 'name role profileImage location isVerified headline')
      .sort({ updatedAt: -1 });

    const formatted = connections.map((conn) => {
      const isSender = conn.sender._id.toString() === req.user._id.toString();
      const peer = isSender ? conn.receiver : conn.sender;
      return {
        connectionId: conn._id,
        connectedSince: conn.updatedAt,
        peer,
      };
    });

    res.json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pending received requests
// @route   GET /api/connections/pending
// @access  Private
const getPendingRequests = async (req, res, next) => {
  try {
    const requests = await Connection.find({
      receiver: req.user._id,
      status: 'pending',
    })
      .populate('sender', 'name role profileImage location isVerified headline')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sent pending requests
// @route   GET /api/connections/sent
// @access  Private
const getSentRequests = async (req, res, next) => {
  try {
    const requests = await Connection.find({
      sender: req.user._id,
      status: 'pending',
    })
      .populate('receiver', 'name role profileImage location isVerified headline')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    next(error);
  }
};

// @desc    Get connection status between current user and target user
// @route   GET /api/connections/status/:targetUserId
// @access  Private
const getConnectionStatus = async (req, res, next) => {
  try {
    const targetUserId = req.params.targetUserId;
    const connection = await Connection.findOne({
      $or: [
        { sender: req.user._id, receiver: targetUserId },
        { sender: targetUserId, receiver: req.user._id },
      ],
    });

    if (!connection) {
      return res.json({ success: true, status: 'none', connection: null });
    }

    if (connection.status === 'accepted') {
      return res.json({ success: true, status: 'connected', connectionId: connection._id });
    }

    if (connection.status === 'pending') {
      const isSender = connection.sender.toString() === req.user._id.toString();
      return res.json({
        success: true,
        status: isSender ? 'pending_sent' : 'pending_received',
        connectionId: connection._id,
      });
    }

    res.json({ success: true, status: connection.status, connectionId: connection._id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  removeConnection,
  getMyConnections,
  getPendingRequests,
  getSentRequests,
  getConnectionStatus,
};
