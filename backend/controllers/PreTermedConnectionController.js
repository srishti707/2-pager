const PreTermedConnection = require("../models/PreTermedConnection");

/**
 * Create Pre-Termed Connection
 */
exports.createPreTermedConnection = async (req, res) => {
  try {
    const payload = req.body;

    const savedConnection = await PreTermedConnection.create(payload);

    res.status(201).json({
      success: true,
      data: savedConnection,
    });
  } catch (error) {
    console.error("PreTermedConnection Error:", error);
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get all
 */
exports.getAllPreTermedConnections = async (req, res) => {
  try {
    const data = await PreTermedConnection.find();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * Get by ID
 */
exports.getPreTermedConnectionById = async (req, res) => {
  try {
    const data = await PreTermedConnection.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

/**
 * Update
 */
exports.updatePreTermedConnection = async (req, res) => {
  try {
    const updated = await PreTermedConnection.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

/**
 * Delete
 */
exports.deletePreTermedConnection = async (req, res) => {
  try {
    await PreTermedConnection.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
