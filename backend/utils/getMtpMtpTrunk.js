const optipackCatalog = require("./optipackCatalog");

/**
 * Get MTP-MTP Trunk based on rules
 *
 * @param {Object} params
 * @param {"SM"|"MM"} params.fiberType
 * @param {number} params.fiberCount
 * @param {number} params.length_m
 * @param {"NS"|"NP"} params.modulePolarity
 *
 * @returns {Array}
 */
function getMtpMtpTrunk({
  fiberType,
  fiberCount,
  length_m,
  modulePolarity
}) {
  // Only NS / NP allowed
  if (!["NS", "NP"].includes(modulePolarity)) {
    return [];
  }

  // NS / NP → Trunk polarity must be B
  const requiredPolarity = "B";

  // Resolve mode key
  const modeKey = fiberType === "SM" ? "single_mode" : "multimode";

  // Resolve fiber count key (24 → "24F")
  const fiberKey = `${fiberCount}F`;

  const trunks =
    optipackCatalog?.MTP_MTP?.Trunk?.[modeKey]?.[fiberKey]?.[requiredPolarity];

  if (!Array.isArray(trunks)) {
    return [];
  }

  // Match exact length
  return trunks.filter(item => item.length_m === length_m);
}

module.exports = { getMtpMtpTrunk };
