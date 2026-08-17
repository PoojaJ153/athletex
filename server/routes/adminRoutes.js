const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getAllUsersAdmin,
  toggleVerifyUser,
  toggleBlockUser,
  deleteUserAdmin,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsersAdmin);
router.put('/users/:id/verify', toggleVerifyUser);
router.put('/users/:id/block', toggleBlockUser);
router.delete('/users/:id', deleteUserAdmin);

module.exports = router;
