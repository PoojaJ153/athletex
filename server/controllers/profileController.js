const PlayerProfile = require('../models/PlayerProfile');
const CoachProfile = require('../models/CoachProfile');
const ScoutProfile = require('../models/ScoutProfile');
const TeamProfile = require('../models/TeamProfile');
const User = require('../models/User');

// @desc    Get profile by user ID
// @route   GET /api/profiles/:userId
// @access  Public
const getProfileByUserId = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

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

// @desc    Update Player Profile
// @route   PUT /api/profiles/player
// @access  Private (Player)
const updatePlayerProfile = async (req, res, next) => {
  try {
    let profile = await PlayerProfile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = new PlayerProfile({ userId: req.user._id });
    }

    const {
      position,
      secondaryPosition,
      age,
      height,
      weight,
      preferredFoot,
      currentTeam,
      experience,
      jerseyNumber,
      playingStyle,
      preferredFormation,
      skills,
      statistics,
      achievements,
      education,
      videos,
      certificates,
      socialLinks,
    } = req.body;

    if (position) profile.position = position;
    if (secondaryPosition !== undefined) profile.secondaryPosition = secondaryPosition;
    if (age !== undefined) profile.age = age;
    if (height !== undefined) profile.height = height;
    if (weight !== undefined) profile.weight = weight;
    if (preferredFoot) profile.preferredFoot = preferredFoot;
    if (currentTeam !== undefined) profile.currentTeam = currentTeam;
    if (experience !== undefined) profile.experience = experience;
    if (jerseyNumber !== undefined) profile.jerseyNumber = jerseyNumber;
    if (playingStyle !== undefined) profile.playingStyle = playingStyle;
    if (preferredFormation !== undefined) profile.preferredFormation = preferredFormation;
    if (skills) profile.skills = { ...profile.skills, ...skills };
    if (statistics) profile.statistics = { ...profile.statistics, ...statistics };
    if (achievements) profile.achievements = achievements;
    if (education) profile.education = education;
    if (videos) profile.videos = videos;
    if (certificates) profile.certificates = certificates;
    if (socialLinks) profile.socialLinks = { ...profile.socialLinks, ...socialLinks };

    // Calculate AthleteX Performance Score
    profile.calculateScore();

    // Calculate Profile Completion %
    let filledFields = 0;
    const totalChecks = 10;
    if (profile.position) filledFields++;
    if (profile.age) filledFields++;
    if (profile.height && profile.weight) filledFields++;
    if (profile.skills && profile.skills.passing > 0) filledFields++;
    if (profile.statistics && profile.statistics.matchesPlayed > 0) filledFields++;
    if (profile.achievements && profile.achievements.length > 0) filledFields++;
    if (profile.videos && profile.videos.length > 0) filledFields++;
    if (profile.certificates && profile.certificates.length > 0) filledFields++;
    if (profile.socialLinks && profile.socialLinks.instagram) filledFields++;
    if (req.user.bio) filledFields++;

    profile.profileCompletion = Math.round((filledFields / totalChecks) * 100);

    await profile.save();

    res.json({
      success: true,
      message: 'Player profile updated successfully',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Coach Profile
// @route   PUT /api/profiles/coach
// @access  Private (Coach)
const updateCoachProfile = async (req, res, next) => {
  try {
    let profile = await CoachProfile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = new CoachProfile({ userId: req.user._id });
    }

    const {
      experience,
      certifications,
      specialization,
      currentTeam,
      philosophy,
      preferredFormation,
      achievements,
      socialLinks,
    } = req.body;

    if (experience !== undefined) profile.experience = experience;
    if (certifications) profile.certifications = certifications;
    if (specialization) profile.specialization = specialization;
    if (currentTeam !== undefined) profile.currentTeam = currentTeam;
    if (philosophy !== undefined) profile.philosophy = philosophy;
    if (preferredFormation) profile.preferredFormation = preferredFormation;
    if (achievements) profile.achievements = achievements;
    if (socialLinks) profile.socialLinks = { ...profile.socialLinks, ...socialLinks };

    await profile.save();
    res.json({ success: true, message: 'Coach profile updated successfully', data: profile });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Scout Profile
// @route   PUT /api/profiles/scout
// @access  Private (Scout)
const updateScoutProfile = async (req, res, next) => {
  try {
    let profile = await ScoutProfile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = new ScoutProfile({ userId: req.user._id });
    }

    const { organization, experience, specialization, regionsCovered } = req.body;
    if (organization !== undefined) profile.organization = organization;
    if (experience !== undefined) profile.experience = experience;
    if (specialization) profile.specialization = specialization;
    if (regionsCovered) profile.regionsCovered = regionsCovered;

    await profile.save();
    res.json({ success: true, message: 'Scout profile updated successfully', data: profile });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Team Profile
// @route   PUT /api/profiles/team
// @access  Private (Team)
const updateTeamProfile = async (req, res, next) => {
  try {
    let profile = await TeamProfile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = new TeamProfile({ userId: req.user._id });
    }

    const {
      teamName,
      logo,
      stadium,
      location,
      league,
      description,
      squadSize,
      contactEmail,
      contactPhone,
      website,
      achievements,
    } = req.body;

    if (teamName !== undefined) profile.teamName = teamName;
    if (logo !== undefined) profile.logo = logo;
    if (stadium !== undefined) profile.stadium = stadium;
    if (location !== undefined) profile.location = location;
    if (league !== undefined) profile.league = league;
    if (description !== undefined) profile.description = description;
    if (squadSize !== undefined) profile.squadSize = squadSize;
    if (contactEmail !== undefined) profile.contactEmail = contactEmail;
    if (contactPhone !== undefined) profile.contactPhone = contactPhone;
    if (website !== undefined) profile.website = website;
    if (achievements) profile.achievements = achievements;

    await profile.save();
    res.json({ success: true, message: 'Team profile updated successfully', data: profile });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Player Match Stats & Recalculate Score
// @route   PUT /api/profiles/stats
// @access  Private
const updatePlayerStats = async (req, res, next) => {
  try {
    let profile = await PlayerProfile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Player profile not found' });
    }

    const { matchesPlayed, goals, assists, cleanSheets, minutesPlayed, yellowCards, redCards } = req.body;
    if (matchesPlayed !== undefined) profile.statistics.matchesPlayed = Number(matchesPlayed);
    if (goals !== undefined) profile.statistics.goals = Number(goals);
    if (assists !== undefined) profile.statistics.assists = Number(assists);
    if (cleanSheets !== undefined) profile.statistics.cleanSheets = Number(cleanSheets);
    if (minutesPlayed !== undefined) profile.statistics.minutesPlayed = Number(minutesPlayed);
    if (yellowCards !== undefined) profile.statistics.yellowCards = Number(yellowCards);
    if (redCards !== undefined) profile.statistics.redCards = Number(redCards);

    profile.calculateScore();
    await profile.save();

    res.json({
      success: true,
      message: 'Match statistics updated & AthleteX Score recalculated',
      data: {
        statistics: profile.statistics,
        performanceScore: profile.performanceScore,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfileByUserId,
  updatePlayerProfile,
  updateCoachProfile,
  updateScoutProfile,
  updateTeamProfile,
  updatePlayerStats,
};
