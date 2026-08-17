const express = require('express');
const router = express.Router();
const {
  applyForOpportunity,
  getMyApplications,
  getReceivedApplications,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorize('player'), applyForOpportunity);
router.get('/my', getMyApplications);
router.get(
  '/received',
  authorize('coach', 'scout', 'team', 'admin'),
  getReceivedApplications
);
router.put('/:id/status', updateApplicationStatus);

module.exports = router;
