const Bug = require("../models/Bug");

// @desc    Get all bugs
// @route   GET /api/bugs
const getBugs = async (req, res) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bugs.length,
      data: bugs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bugs",
      error: error.message
    });
  }
};

// @desc    Get a single bug
// @route   GET /api/bugs/:id
const getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      data: bug
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid bug ID"
    });
  }
};

// @desc    Create a bug
// @route   POST /api/bugs
const createBug = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required"
      });
    }

    const bug = await Bug.create({
      title,
      description,
      priority,
      status
    });

    res.status(201).json({
      success: true,
      message: "Bug created successfully",
      data: bug
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update a bug
// @route   PUT /api/bugs/:id
const updateBug = async (req, res) => {
  try {
    const allowedFields = ["title", "description", "priority", "status"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Bug updated successfully",
      data: bug
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete a bug
// @route   DELETE /api/bugs/:id
const deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Bug deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid bug ID"
    });
  }
};

module.exports = {
  getBugs,
  getBugById,
  createBug,
  updateBug,
  deleteBug
};
