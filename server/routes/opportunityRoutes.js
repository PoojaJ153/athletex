const express = require('express');
const router = express.Router();
const {
  getOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
  toggleSaveOpportunity,
  getSavedOpportunities,
} = require('../controllers/opportunityController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getOpportunities);
router.get('/saved/my', protect, getSavedOpportunities);
router.get('/:id', getOpportunityById);
router.post(
  '/',
  protect,
  authorize('coach', 'scout', 'team', 'admin'),
  createOpportunity
);
router.put(
  '/:id',
  protect,
  authorize('coach', 'scout', 'team', 'admin'),
  updateOpportunity
);
router.delete('/:id', protect, deleteOpportunity);
router.post('/:id/save', protect, toggleSaveOpportunity);

module.exports = router;
