const express = require('express');
const router = express.Router();
const Requirement = require('../models/Requirement');

// Helper function for error response
const sendError = (res, status, message) => {
  console.error(`[API Error] ${status}: ${message}`);
  res.status(status).json({ error: message });
};

/**
 * POST /api/requirements
 * Create a new requirement posting
 */
router.post('/', async (req, res) => {
  try {
    console.log('[API] Creating new requirement:', req.body);

    const { eventName, eventType, date, dateRangeEnd, location, venue, hiringType } = req.body;

    // Validate required fields
    if (!eventName || !eventType || !date || !location || !hiringType) {
      return sendError(res, 400, 'Missing required fields');
    }

    // Validate hiring type
    if (!['planner', 'performer', 'crew'].includes(hiringType)) {
      return sendError(res, 400, 'Invalid hiring type');
    }

    // Create new requirement
    const newRequirement = new Requirement({
      eventName,
      eventType,
      date: new Date(date),
      dateRangeEnd: dateRangeEnd ? new Date(dateRangeEnd) : undefined,
      location,
      venue: venue || undefined,
      hiringType,
      plannerSpecifics: req.body.plannerSpecifics || undefined,
      performerSpecifics: req.body.performerSpecifics || undefined,
      crewSpecifics: req.body.crewSpecifics || undefined,
    });

    const savedRequirement = await newRequirement.save();

    console.log('[API] Requirement created successfully:', savedRequirement._id);

    res.status(201).json({
      id: savedRequirement._id,
      message: 'Requirement posted successfully',
      data: savedRequirement,
    });
  } catch (error) {
    console.error('[API] Error creating requirement:', error);
    sendError(res, 500, error.message || 'Failed to create requirement');
  }
});

/**
 * GET /api/requirements
 * Get all requirements, optionally filtered by hiring type
 */
router.get('/', async (req, res) => {
  try {
    const { hiringType, status, page = 1, limit = 10 } = req.query;

    console.log('[API] Fetching requirements. Filters:', { hiringType, status, page, limit });

    // Build filter object
    const filter = { status: status || 'active' };
    if (hiringType && ['planner', 'performer', 'crew'].includes(hiringType)) {
      filter.hiringType = hiringType;
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Fetch requirements
    const requirements = await Requirement.find(filter)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean();

    const total = await Requirement.countDocuments(filter);

    console.log(`[API] Found ${requirements.length} requirements out of ${total} total`);

    res.json({
      data: requirements,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('[API] Error fetching requirements:', error);
    sendError(res, 500, error.message || 'Failed to fetch requirements');
  }
});

/**
 * GET /api/requirements/:id
 * Get a specific requirement by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log('[API] Fetching requirement:', id);

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return sendError(res, 400, 'Invalid requirement ID');
    }

    const requirement = await Requirement.findById(id);

    if (!requirement) {
      return sendError(res, 404, 'Requirement not found');
    }

    console.log('[API] Requirement found:', id);

    res.json({ data: requirement });
  } catch (error) {
    console.error('[API] Error fetching requirement:', error);
    sendError(res, 500, error.message || 'Failed to fetch requirement');
  }
});

/**
 * PUT /api/requirements/:id
 * Update a requirement
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log('[API] Updating requirement:', id);

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return sendError(res, 400, 'Invalid requirement ID');
    }

    // Only allow updates to specific fields
    const allowedUpdates = [
      'status',
      'plannerSpecifics',
      'performerSpecifics',
      'crewSpecifics',
    ];
    const updates = {};

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedRequirement = await Requirement.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedRequirement) {
      return sendError(res, 404, 'Requirement not found');
    }

    console.log('[API] Requirement updated successfully:', id);

    res.json({
      message: 'Requirement updated successfully',
      data: updatedRequirement,
    });
  } catch (error) {
    console.error('[API] Error updating requirement:', error);
    sendError(res, 500, error.message || 'Failed to update requirement');
  }
});

/**
 * DELETE /api/requirements/:id
 * Delete a requirement
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log('[API] Deleting requirement:', id);

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return sendError(res, 400, 'Invalid requirement ID');
    }

    const deletedRequirement = await Requirement.findByIdAndDelete(id);

    if (!deletedRequirement) {
      return sendError(res, 404, 'Requirement not found');
    }

    console.log('[API] Requirement deleted successfully:', id);

    res.json({
      message: 'Requirement deleted successfully',
      id: id,
    });
  } catch (error) {
    console.error('[API] Error deleting requirement:', error);
    sendError(res, 500, error.message || 'Failed to delete requirement');
  }
});

/**
 * GET /api/requirements/stats/by-type
 * Get statistics on requirements by hiring type
 */
router.get('/stats/by-type', async (req, res) => {
  try {
    console.log('[API] Fetching statistics by hiring type');

    const stats = await Requirement.aggregate([
      {
        $group: {
          _id: '$hiringType',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json({ data: stats });
  } catch (error) {
    console.error('[API] Error fetching stats:', error);
    sendError(res, 500, error.message || 'Failed to fetch statistics');
  }
});

module.exports = router;
