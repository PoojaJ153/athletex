const User = require('../models/User');
const PlayerProfile = require('../models/PlayerProfile');
const CoachProfile = require('../models/CoachProfile');
const ScoutProfile = require('../models/ScoutProfile');
const TeamProfile = require('../models/TeamProfile');

// @desc    Get all users with advanced filtering, search and discovery
// @route   GET /api/users
// @access  Public
const getUsers = async (req, res, next) => {
  try {
    const {
      role,
      search,
      location,
      position,
      foot,
      minAge,
      maxAge,
      minScore,
      minExp,
      verified,
      sort,
      page = 1,
      limit = 20,
    } = req.query;

    const query = { isBlocked: false };

    if (role && role !== 'all') {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { headline: { $regex: search, $options: 'i' } },
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (verified === 'true') {
      query.isVerified = true;
    }

    const skip = (Number(page) - 1) * Number(limit);
    let users = await User.find(query)
      .select('-password')
      .skip(skip)
      .limit(Number(limit))
      .sort(sort === 'newest' ? { createdAt: -1 } : { isVerified: -1, createdAt: -1 });

    const total = await User.countDocuments(query);

    // Fetch corresponding role profiles
    const userIds = users.map((u) => u._id);
    const [playerProfiles, coachProfiles, scoutProfiles, teamProfiles] = await Promise.all([
      PlayerProfile.find({ userId: { $in: userIds } }),
      CoachProfile.find({ userId: { $in: userIds } }),
      ScoutProfile.find({ userId: { $in: userIds } }),
      TeamProfile.find({ userId: { $in: userIds } }),
    ]);

    const playerMap = new Map(playerProfiles.map((p) => [p.userId.toString(), p]));
    const coachMap = new Map(coachProfiles.map((c) => [c.userId.toString(), c]));
    const scoutMap = new Map(scoutProfiles.map((s) => [s.userId.toString(), s]));
    const teamMap = new Map(teamProfiles.map((t) => [t.userId.toString(), t]));

    let populatedUsers = users.map((u) => {
      const uObj = u.toObject();
      if (u.role === 'player') uObj.playerProfile = playerMap.get(u._id.toString()) || null;
      if (u.role === 'coach') uObj.coachProfile = coachMap.get(u._id.toString()) || null;
      if (u.role === 'scout') uObj.scoutProfile = scoutMap.get(u._id.toString()) || null;
      if (u.role === 'team') uObj.teamProfile = teamMap.get(u._id.toString()) || null;
      return uObj;
    });

    // Apply Player-specific filters if passed
    if (position && position !== 'all') {
      populatedUsers = populatedUsers.filter(
        (u) =>
          u.role !== 'player' ||
          (u.playerProfile &&
            (u.playerProfile.position.toLowerCase().includes(position.toLowerCase()) ||
              u.playerProfile.secondaryPosition.toLowerCase().includes(position.toLowerCase())))
      );
    }

    if (foot && foot !== 'all') {
      populatedUsers = populatedUsers.filter(
        (u) =>
          u.role !== 'player' ||
          (u.playerProfile && u.playerProfile.preferredFoot.toLowerCase() === foot.toLowerCase())
      );
    }

    if (minAge) {
      populatedUsers = populatedUsers.filter(
        (u) => u.role !== 'player' || (u.playerProfile && u.playerProfile.age >= Number(minAge))
      );
    }

    if (maxAge) {
      populatedUsers = populatedUsers.filter(
        (u) => u.role !== 'player' || (u.playerProfile && u.playerProfile.age <= Number(maxAge))
      );
    }

    if (minScore) {
      populatedUsers = populatedUsers.filter(
        (u) => u.role !== 'player' || (u.playerProfile && u.playerProfile.performanceScore >= Number(minScore))
      );
    }

    res.json({
      success: true,
      count: populatedUsers.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: populatedUsers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user with full profile details
// @route   GET /api/users/:id
// @access  Public
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    let profile = null;
    if (user.role === 'player') {
      profile = await PlayerProfile.findOne({ userId: user._id });
    } else if (user.role === 'coach') {
      profile = await CoachProfile.findOne({ userId: user._id });
    } else if (user.role === 'scout') {
      profile = await ScoutProfile.findOne({ userId: user._id });
    } else if (user.role === 'team') {
      profile = await TeamProfile.findOne({ userId: user._id });
    }

    res.json({
      success: true,
      data: {
        user,
        profile,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update basic user details
// @route   PUT /api/users/:id
// @access  Private
const updateUser = async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this profile' });
    }

    const { name, location, headline, bio, phone, profileImage, coverImage } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (location) user.location = location;
    if (headline !== undefined) user.headline = headline;
    if (bio !== undefined) user.bio = bio;
    if (phone !== undefined) user.phone = phone;
    if (profileImage) user.profileImage = profileImage;
    if (coverImage) user.coverImage = coverImage;

    await user.save();
    res.json({ success: true, message: 'Profile updated successfully', data: user });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUserById,
  updateUser,
};
