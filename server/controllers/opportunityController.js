const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Get all opportunities with search and filters
// @route   GET /api/opportunities
// @access  Public
const getOpportunities = async (req, res, next) => {
  try {
    const {
      type,
      search,
      location,
      position,
      status = 'Active',
      page = 1,
      limit = 12,
    } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (type && type !== 'All') {
      query.type = type;
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { organization: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    if (position && position !== 'all') {
      query['requirements.positions'] = { $regex: position, $options: 'i' };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const opportunities = await Opportunity.find(query)
      .populate('creator', 'name role profileImage location isVerified')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Opportunity.countDocuments(query);

    res.json({
      success: true,
      count: opportunities.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: opportunities,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single opportunity
// @route   GET /api/opportunities/:id
// @access  Public
const getOpportunityById = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).populate(
      'creator',
      'name role profileImage location isVerified headline'
    );

    if (!opportunity) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    // Increment views
    opportunity.viewsCount += 1;
    await opportunity.save();

    // Check if current user has applied or saved
    let hasApplied = false;
    let applicationStatus = null;
    let isSaved = false;

    if (req.user) {
      const app = await Application.findOne({
        opportunity: opportunity._id,
        applicant: req.user._id,
      });
      if (app) {
        hasApplied = true;
        applicationStatus = app.status;
      }
      isSaved = opportunity.savedBy.includes(req.user._id);
    }

    res.json({
      success: true,
      data: {
        opportunity,
        hasApplied,
        applicationStatus,
        isSaved,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create opportunity
// @route   POST /api/opportunities
// @access  Private (Coach, Scout, Team, Admin)
const createOpportunity = async (req, res, next) => {
  try {
    const {
      title,
      organization,
      type,
      location,
      description,
      requirements,
      compensation,
      deadline,
      startDate,
      slotsAvailable,
    } = req.body;

    if (!title || !organization || !location || !description || !deadline) {
      return res.status(400).json({ success: false, message: 'Please provide all required opportunity fields' });
    }

    const opportunity = await Opportunity.create({
      creator: req.user._id,
      title,
      organization,
      type: type || 'Club Trials',
      location,
      description,
      requirements: requirements || { positions: [], skills: [] },
      compensation: compensation || 'Competitive / Contract / Scholarship',
      deadline: new Date(deadline),
      startDate: startDate ? new Date(startDate) : undefined,
      slotsAvailable: slotsAvailable ? Number(slotsAvailable) : 5,
    });

    const populated = await Opportunity.findById(opportunity._id).populate(
      'creator',
      'name role profileImage isVerified'
    );

    res.status(201).json({
      success: true,
      message: 'Opportunity published successfully',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update opportunity
// @route   PUT /api/opportunities/:id
// @access  Private
const updateOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    if (opportunity.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this opportunity' });
    }

    const updated = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, message: 'Opportunity updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete opportunity
// @route   DELETE /api/opportunities/:id
// @access  Private
const deleteOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    if (opportunity.creator.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this opportunity' });
    }

    await Application.deleteMany({ opportunity: opportunity._id });
    await Opportunity.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Opportunity deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle save/bookmark opportunity
// @route   POST /api/opportunities/:id/save
// @access  Private
const toggleSaveOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    const isSaved = opportunity.savedBy.includes(req.user._id);

    if (isSaved) {
      opportunity.savedBy = opportunity.savedBy.filter(
        (id) => id.toString() !== req.user._id.toString()
      );
    } else {
      opportunity.savedBy.push(req.user._id);
    }

    await opportunity.save();

    res.json({
      success: true,
      message: isSaved ? 'Opportunity removed from saved list' : 'Opportunity saved successfully',
      isSaved: !isSaved,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's saved opportunities
// @route   GET /api/opportunities/saved/my
// @access  Private
const getSavedOpportunities = async (req, res, next) => {
  try {
    const saved = await Opportunity.find({ savedBy: req.user._id })
      .populate('creator', 'name role profileImage location isVerified')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: saved.length, data: saved });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
  toggleSaveOpportunity,
  getSavedOpportunities,
};
