const express = require('express');
const router = express.Router();
const {
  getProfileByUserId,
  updatePlayerProfile,
  updateCoachProfile,
  updateScoutProfile,
  updateTeamProfile,
  updatePlayerStats,
} = require('../controllers/profileController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/:userId', getProfileByUserId);
router.put('/player', protect, authorize('player'), updatePlayerProfile);
router.put('/coach', protect, authorize('coach'), updateCoachProfile);
router.put('/scout', protect, authorize('scout'), updateScoutProfile);
router.put('/team', protect, authorize('team'), updateTeamProfile);
router.put('/stats', protect, authorize('player'), updatePlayerStats);

module.exports = router;
