const User = require('../models/User');
const PlayerProfile = require('../models/PlayerProfile');
const CoachProfile = require('../models/CoachProfile');
const ScoutProfile = require('../models/ScoutProfile');
const TeamProfile = require('../models/TeamProfile');
const generateToken = require('../utils/tokenGenerator');

// @desc    Register a new user & create role-specific profile
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, location, profileImage, gender, dateOfBirth } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email address' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'player',
      location: location || 'London, UK',
      profileImage: profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    });

    // Create corresponding profile
    if (user.role === 'player') {
      await PlayerProfile.create({
        userId: user._id,
        position: 'Central Midfielder',
        age: dateOfBirth ? new Date().getFullYear() - new Date(dateOfBirth).getFullYear() : 20,
      });
    } else if (user.role === 'coach') {
      await CoachProfile.create({
        userId: user._id,
      });
    } else if (user.role === 'scout') {
      await ScoutProfile.create({
        userId: user._id,
      });
    } else if (user.role === 'team') {
      await TeamProfile.create({
        userId: user._id,
        teamName: user.name,
      });
    }

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        location: user.location,
        isVerified: user.isVerified,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide an email and password' });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (user.isBlocked) {
      return res.status(403).json({ success: false, message: 'This account has been suspended by administration.' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        coverImage: user.coverImage,
        location: user.location,
        headline: user.headline,
        bio: user.bio,
        isVerified: user.isVerified,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    let roleProfile = null;

    if (user.role === 'player') {
      roleProfile = await PlayerProfile.findOne({ userId: user._id });
    } else if (user.role === 'coach') {
      roleProfile = await CoachProfile.findOne({ userId: user._id });
    } else if (user.role === 'scout') {
      roleProfile = await ScoutProfile.findOne({ userId: user._id });
    } else if (user.role === 'team') {
      roleProfile = await TeamProfile.findOne({ userId: user._id });
    }

    res.json({
      success: true,
      data: {
        user,
        roleProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update password
// @route   PUT /api/auth/password
// @access  Private
const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password does not match' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user privacy & notification settings
// @route   PUT /api/auth/settings
// @access  Private
const updateSettings = async (req, res, next) => {
  try {
    const { privacySettings, notificationSettings } = req.body;
    const user = await User.findById(req.user._id);

    if (privacySettings) {
      user.privacySettings = { ...user.privacySettings, ...privacySettings };
    }
    if (notificationSettings) {
      user.notificationSettings = { ...user.notificationSettings, ...notificationSettings };
    }

    await user.save();
    res.json({ success: true, message: 'Settings saved successfully', data: user });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  updatePassword,
  updateSettings,
};
