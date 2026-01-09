// const { SPLICE_SOLUTION_CATALOG } = require("./spliceSolution");

// function getSpliceSolution(fiberType, cassetteCapacity) {
//   if (!fiberType || !cassetteCapacity) return null;

//   const fiberKey =
//     fiberType.toLowerCase() === "singlemode" ? "singlemode" : "multimode";

//   const cassetteKey = cassetteCapacity === 12 ? "single" : "double";

//   return (
//     SPLICE_SOLUTION_CATALOG?.[fiberKey]?.[cassetteKey]?.[0] || null
//   );
// }

// module.exports = { getSpliceSolution };

const { SPLICE_SOLUTION_CATALOG } = require("./spliceSolution");

/**
 * @param {string} fiberType        "singlemode" | "multimode"
 * @param {number} cassetteCapacity 12 | 24
 * @param {string} connectorType    "UPC" | "APC" (only for singlemode)
 */
function getSpliceSolution(
  fiberType,
  cassetteCapacity,
  connectorType = "UPC"
) {
  if (!fiberType || !cassetteCapacity) return null;

  const fiberKey =
    fiberType.toLowerCase() === "singlemode" ? "singlemode" : "multimode";

  const cassetteKey = cassetteCapacity === 12 ? "single" : "double";

  // 🔹 Single Mode → UPC / APC
  if (fiberKey === "singlemode") {
    return (
      SPLICE_SOLUTION_CATALOG?.singlemode?.[connectorType]?.[cassetteKey]?.[0] ||
      null
    );
  }

  // 🔹 Multimode → no UPC/APC concept
  return (
    SPLICE_SOLUTION_CATALOG?.multimode?.[cassetteKey]?.[0] || null
  );
}

module.exports = { getSpliceSolution };

