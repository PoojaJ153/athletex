const User = require('../models/User');
const PlayerProfile = require('../models/PlayerProfile');
const CoachProfile = require('../models/CoachProfile');
const ScoutProfile = require('../models/ScoutProfile');
const TeamProfile = require('../models/TeamProfile');
const Post = require('../models/Post');
const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const Report = require('../models/Report');
const Notification = require('../models/Notification');

// @desc    Get complete platform statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      playersCount,
      coachesCount,
      scoutsCount,
      teamsCount,
      verifiedUsersCount,
      blockedUsersCount,
      totalPosts,
      totalOpportunities,
      totalApplications,
      pendingReportsCount,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'player' }),
      User.countDocuments({ role: 'coach' }),
      User.countDocuments({ role: 'scout' }),
      User.countDocuments({ role: 'team' }),
      User.countDocuments({ isVerified: true }),
      User.countDocuments({ isBlocked: true }),
      Post.countDocuments(),
      Opportunity.countDocuments(),
      Application.countDocuments(),
      Report.countDocuments({ status: 'Pending' }),
    ]);

    const recentUsers = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(6);

    const recentReports = await Report.find()
      .populate('reporter', 'name email role')
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      data: {
        totalUsers,
        roleBreakdown: {
          players: playersCount,
          coaches: coachesCount,
          scouts: scoutsCount,
          teams: teamsCount,
        },
        verifiedUsers: verifiedUsersCount,
        blockedUsers: blockedUsersCount,
        totalPosts,
        totalOpportunities,
        totalApplications,
        pendingReports: pendingReportsCount,
        recentUsers,
        recentReports,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users for admin management table
// @route   GET /api/admin/users
// @access  Private (Admin)
const getAllUsersAdmin = async (req, res, next) => {
  try {
    const { role, search, status } = req.query;
    const query = {};

    if (role && role !== 'all') {
      query.role = role;
    }

    if (status === 'verified') {
      query.isVerified = true;
    } else if (status === 'unverified') {
      query.isVerified = false;
    } else if (status === 'blocked') {
      query.isBlocked = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle verify user status
// @route   PUT /api/admin/users/:id/verify
// @access  Private (Admin)
const toggleVerifyUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.isVerified = !user.isVerified;
    await user.save();

    if (user.isVerified) {
      await Notification.create({
        recipient: user._id,
        sender: req.user._id,
        type: 'profile_verified',
        message: 'Congratulations! Your AthleteX profile has been officially verified with a blue badge.',
      });
    }

    res.json({
      success: true,
      message: user.isVerified ? 'User verified successfully' : 'User unverified',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle block/unblock user
// @route   PUT /api/admin/users/:id/block
// @access  Private (Admin)
const toggleBlockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot block administrator account' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      success: true,
      message: user.isBlocked ? 'User account suspended' : 'User account restored',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user account and all profiles
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
const deleteUserAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete admin account' });
    }

    await PlayerProfile.deleteMany({ userId: user._id });
    await CoachProfile.deleteMany({ userId: user._id });
    await ScoutProfile.deleteMany({ userId: user._id });
    await TeamProfile.deleteMany({ userId: user._id });
    await Post.deleteMany({ author: user._id });
    await Application.deleteMany({ applicant: user._id });
    await User.findByIdAndDelete(user._id);

    res.json({ success: true, message: 'User and all associated data deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAllUsersAdmin,
  toggleVerifyUser,
  toggleBlockUser,
  deleteUserAdmin,
};
