import express from 'express';
import { body, validationResult } from 'express-validator';
import Complaint from '../models/Complaint.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/complaints
// @desc    Create a new complaint
// @access  Private
router.post('/', authenticate, [
  body('complaintText').trim().notEmpty().withMessage('Complaint text is required'),
  body('analysis').optional().isObject()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { complaintText, analysis, status, notes } = req.body;

    const complaint = new Complaint({
      userId: req.user._id,
      complaintText,
      analysis: analysis || {},
      status: status || 'draft',
      notes
    });

    await complaint.save();

    res.status(201).json({
      success: true,
      message: 'Complaint saved successfully',
      complaint
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to save complaint', 
      error: error.message 
    });
  }
});

// @route   GET /api/complaints
// @desc    Get all complaints for the authenticated user
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, limit = 50, skip = 0 } = req.query;
    
    const query = { userId: req.user._id };
    if (status) {
      query.status = status;
    }

    const complaints = await Complaint.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Complaint.countDocuments(query);

    res.json({
      success: true,
      complaints,
      total,
      limit: parseInt(limit),
      skip: parseInt(skip)
    });
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch complaints', 
      error: error.message 
    });
  }
});

// @route   GET /api/complaints/:id
// @desc    Get a single complaint by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({ 
        success: false, 
        message: 'Complaint not found' 
      });
    }

    res.json({
      success: true,
      complaint
    });
  } catch (error) {
    console.error('Get complaint error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch complaint', 
      error: error.message 
    });
  }
});

// @route   PUT /api/complaints/:id
// @desc    Update a complaint
// @access  Private
router.put('/:id', authenticate, [
  body('complaintText').optional().trim().notEmpty().withMessage('Complaint text cannot be empty'),
  body('status').optional().isIn(['draft', 'submitted', 'resolved']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const complaint = await Complaint.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({ 
        success: false, 
        message: 'Complaint not found' 
      });
    }

    // Update fields
    if (req.body.complaintText) complaint.complaintText = req.body.complaintText;
    if (req.body.analysis) complaint.analysis = req.body.analysis;
    if (req.body.status) complaint.status = req.body.status;
    if (req.body.notes !== undefined) complaint.notes = req.body.notes;
    
    complaint.updatedAt = new Date();

    await complaint.save();

    res.json({
      success: true,
      message: 'Complaint updated successfully',
      complaint
    });
  } catch (error) {
    console.error('Update complaint error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update complaint', 
      error: error.message 
    });
  }
});

// @route   DELETE /api/complaints/:id
// @desc    Delete a complaint
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({ 
        success: false, 
        message: 'Complaint not found' 
      });
    }

    res.json({
      success: true,
      message: 'Complaint deleted successfully'
    });
  } catch (error) {
    console.error('Delete complaint error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete complaint', 
      error: error.message 
    });
  }
});

export default router;

