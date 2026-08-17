const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const Notification = require('../models/Notification');
const PlayerProfile = require('../models/PlayerProfile');

// @desc    Apply for an opportunity
// @route   POST /api/applications
// @access  Private (Player)
const applyForOpportunity = async (req, res, next) => {
  try {
    const {
      opportunityId,
      position,
      experience,
      message,
      highlightVideoUrl,
      resumeUrl,
    } = req.body;

    if (!opportunityId || !message) {
      return res.status(400).json({ success: false, message: 'Opportunity ID and statement are required' });
    }

    const opportunity = await Opportunity.findById(opportunityId);
    if (!opportunity) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    if (opportunity.status !== 'Active') {
      return res.status(400).json({ success: false, message: 'This opportunity is no longer accepting applications' });
    }

    // Check if already applied
    const existing = await Application.findOne({
      opportunity: opportunityId,
      applicant: req.user._id,
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already applied for this opportunity' });
    }

    // Get player profile info if not supplied
    let playerPos = position;
    let playerExp = experience;
    if (!playerPos) {
      const pProfile = await PlayerProfile.findOne({ userId: req.user._id });
      if (pProfile) {
        playerPos = pProfile.position;
        playerExp = pProfile.experience;
      }
    }

    const application = await Application.create({
      opportunity: opportunityId,
      applicant: req.user._id,
      position: playerPos || 'Player',
      experience: playerExp || 1,
      message,
      highlightVideoUrl: highlightVideoUrl || '',
      resumeUrl: resumeUrl || '',
      status: 'Submitted',
    });

    // Notify opportunity creator
    await Notification.create({
      recipient: opportunity.creator,
      sender: req.user._id,
      type: 'opportunity_posted',
      message: `${req.user.name} applied for "${opportunity.title}"`,
      relatedId: application._id.toString(),
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully! Track your status in Applications.',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's submitted applications
// @route   GET /api/applications/my
// @access  Private
const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({
        path: 'opportunity',
        populate: {
          path: 'creator',
          select: 'name role profileImage location isVerified',
        },
      })
      .sort({ submittedAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications received for an opportunity (or all opportunities by creator)
// @route   GET /api/applications/received
// @access  Private (Coach, Scout, Team, Admin)
const getReceivedApplications = async (req, res, next) => {
  try {
    const { opportunityId } = req.query;
    let oppQuery = { creator: req.user._id };

    if (req.user.role === 'admin') {
      oppQuery = {};
    }

    const myOpportunities = await Opportunity.find(oppQuery).select('_id');
    const oppIds = myOpportunities.map((o) => o._id);

    let appQuery = { opportunity: { $in: oppIds } };
    if (opportunityId) {
      appQuery.opportunity = opportunityId;
    }

    const applications = await Application.find(appQuery)
      .populate('opportunity', 'title organization location type deadline')
      .populate('applicant', 'name role profileImage location isVerified headline')
      .sort({ submittedAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (Shortlist, Accept, Reject)
// @route   PUT /api/applications/:id/status
// @access  Private (Creator of opportunity or Admin)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status, reviewNotes } = req.body;
    const application = await Application.findById(req.params.id).populate('opportunity');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (
      application.opportunity.creator.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this application' });
    }

    if (status) application.status = status;
    if (reviewNotes !== undefined) application.reviewNotes = reviewNotes;

    await application.save();

    // Notify applicant of status change
    await Notification.create({
      recipient: application.applicant,
      sender: req.user._id,
      type: 'application_status',
      message: `Your application for "${application.opportunity.title}" status changed to: ${status}`,
      relatedId: application._id.toString(),
    });

    res.json({
      success: true,
      message: `Application marked as ${status}`,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyForOpportunity,
  getMyApplications,
  getReceivedApplications,
  updateApplicationStatus,
};
