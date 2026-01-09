const express = require("express");
const {
  createPreTermedConnection,
  getAllPreTermedConnections,
  getPreTermedConnectionById,
  updatePreTermedConnection,
  deletePreTermedConnection,
} = require("../controllers/PreTermedConnectionController");

const router = express.Router();

// Create
router.post("/", createPreTermedConnection);

// Read all
router.get("/", getAllPreTermedConnections);

// Read one
router.get("/:id", getPreTermedConnectionById);

// Update
router.put("/:id", updatePreTermedConnection);

// Delete
router.delete("/:id", deletePreTermedConnection);

module.exports = router;
