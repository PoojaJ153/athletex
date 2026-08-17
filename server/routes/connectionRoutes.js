const express = require('express');
const router = express.Router();
const {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  removeConnection,
  getMyConnections,
  getPendingRequests,
  getSentRequests,
  getConnectionStatus,
} = require('../controllers/connectionController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/request/:targetUserId', sendConnectionRequest);
router.put('/:id/accept', acceptConnectionRequest);
router.put('/:id/reject', rejectConnectionRequest);
router.delete('/:id', removeConnection);
router.get('/my', getMyConnections);
router.get('/pending', getPendingRequests);
router.get('/sent', getSentRequests);
router.get('/status/:targetUserId', getConnectionStatus);

module.exports = router;
