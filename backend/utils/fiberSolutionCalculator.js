// const CASSETTE_CAPACITY = 24; // fibers per cassette
// const CHASSIS_CAPACITY = 6;  // cassettes per chassis

// function calculateFiberSolution(customerRacks, fibersPerRack) {
//   // 🔹 Per-rack calculation
//   const cassettesPerRack = Math.ceil(fibersPerRack / CASSETTE_CAPACITY);
//   const chassisPerRack = Math.ceil(cassettesPerRack / CHASSIS_CAPACITY);

//   // 🔹 Total calculation
//   const totalCassettes = cassettesPerRack * customerRacks;
//   const totalChassis = chassisPerRack * customerRacks;

//   return {
//     input: {
//       customerRacks,
//       fibersPerRack,
//     },

//     perRackSolution: [
//       {
//         name: "24F Double Cassette",
//         quantity: cassettesPerRack,
//       },
//       {
//         name: "6-Slot Standard Chassis",
//         quantity: chassisPerRack,
//       },
//       {
//         name: "Cable Manager",
//         quantity: chassisPerRack,
//       },
//       {
//         name: "Rear Manager",
//         quantity: chassisPerRack,
//       },
//     ],

//     totalSolution: [
//       {
//         name: "24F Double Cassette",
//         quantity: totalCassettes,
//       },
//       {
//         name: "6-Slot Standard Chassis",
//         quantity: totalChassis,
//       },
//       {
//         name: "Cable Manager",
//         quantity: totalChassis,
//       },
//       {
//         name: "Rear Manager",
//         quantity: totalChassis,
//       },
//     ],
//   };
// }

// module.exports = { calculateFiberSolution };

// const CASSETTE_CAPACITY = 24; // fibers per cassette
// const STANDARD_CHASSIS_CAPACITY = 6;   // 1U chassis
// const LARGE_CHASSIS_CAPACITY = 24;      // 4U chassis

// function calculateFiberSolution(customerRacks, fibersPerRack) {
//   // 🔹 Step 1: Cassettes per rack
//   const cassettesPerRack = Math.ceil(fibersPerRack / CASSETTE_CAPACITY);

//   let chassisType;
//   let chassisCapacity;
//   let chassisPerRack;

//   // 🔹 Step 2: Decide chassis type per rack
//   if (cassettesPerRack >= LARGE_CHASSIS_CAPACITY) {
//     // Use 4U chassis
//     chassisType = "4U Chassis";
//     chassisCapacity = LARGE_CHASSIS_CAPACITY;
//     chassisPerRack = Math.ceil(cassettesPerRack / LARGE_CHASSIS_CAPACITY);
//   } else {
//     // Use 1U standard chassis
//     chassisType = "1U Standard Chassis";
//     chassisCapacity = STANDARD_CHASSIS_CAPACITY;
//     chassisPerRack = Math.ceil(cassettesPerRack / STANDARD_CHASSIS_CAPACITY);
//   }

//   // 🔹 Step 3: Totals
//   const totalCassettes = cassettesPerRack * customerRacks;
//   const totalChassis = chassisPerRack * customerRacks;

//   return {
//     input: {
//       customerRacks,
//       fibersPerRack,
//     },

//     perRackSolution: [
//       {
//         name: "24F Double Cassette",
//         quantity: cassettesPerRack,
//       },
//       {
//         name: chassisType,
//         quantity: chassisPerRack,
//         capacity: `${chassisCapacity} cassettes`,
//       },
//       {
//         name: "Front Cable Manager",
//         quantity: chassisPerRack,
//       },
//       {
//         name: "Rear Cable Manager",
//         quantity: chassisPerRack,
//       },
//     ],

//     totalSolution: [
//       {
//         name: "24F Double Cassette",
//         quantity: totalCassettes,
//       },
//       {
//         name: chassisType,
//         quantity: totalChassis,
//       },
//       {
//         name: "Front Cable Manager",
//         quantity: totalChassis,
//       },
//       {
//         name: "Rear Cable Manager",
//         quantity: totalChassis,
//       },
//     ],
//   };
// }

// module.exports = { calculateFiberSolution };
















////////////////////////////////////////////////////////


// const STANDARD_CHASSIS_CAPACITY = 6;   // 1U chassis
// const LARGE_CHASSIS_CAPACITY = 24;      // 4U chassis

// function getChassisSolution(cassettesPerRack) {
//   if (cassettesPerRack >= LARGE_CHASSIS_CAPACITY) {
//     return {
//       chassisType: "4U Chassis",
//       chassisCapacity: LARGE_CHASSIS_CAPACITY,
//       chassisPerRack: Math.ceil(cassettesPerRack / LARGE_CHASSIS_CAPACITY),
//     };
//   }

//   return {
//     chassisType: "1U Standard Chassis",
//     chassisCapacity: STANDARD_CHASSIS_CAPACITY,
//     chassisPerRack: Math.ceil(cassettesPerRack / STANDARD_CHASSIS_CAPACITY),
//   };
// }

// function buildSolution({
//   cassetteName,
//   cassetteCapacity,
//   customerRacks,
//   fibersPerRack,
// }) {
//   const cassettesPerRack = Math.ceil(fibersPerRack / cassetteCapacity);
//   const { chassisType, chassisCapacity, chassisPerRack } =
//     getChassisSolution(cassettesPerRack);

//   return {
//     cassetteType: cassetteName,
//     cassetteCapacity: `${cassetteCapacity}F`,

//     perRackSolution: [
//       {
//         name: cassetteName,
//         quantity: cassettesPerRack,
//       },
//       {
//         name: chassisType,
//         quantity: chassisPerRack,
//         capacity: `${chassisCapacity} cassettes`,
//       },
//       {
//         name: "Front Cable Manager",
//         quantity: chassisPerRack,
//       },
//       {
//         name: "Rear Cable Manager",
//         quantity: chassisPerRack,
//       },
//     ],

//     totalSolution: [
//       {
//         name: cassetteName,
//         quantity: cassettesPerRack * customerRacks,
//       },
//       {
//         name: chassisType,
//         quantity: chassisPerRack * customerRacks,
//       },
//       {
//         name: "Front Cable Manager",
//         quantity: chassisPerRack * customerRacks,
//       },
//       {
//         name: "Rear Cable Manager",
//         quantity: chassisPerRack * customerRacks,
//       },
//     ],
//   };
// }

// function calculateFiberSolution(customerRacks, fibersPerRack) {
//   return {
//     input: {
//       customerRacks,
//       fibersPerRack,
//     },

//     solutions: [
//       // 🔹 12F Single Cassette Solution
//       buildSolution({
//         cassetteName: "12F Single Cassette",
//         cassetteCapacity: 12,
//         customerRacks,
//         fibersPerRack,
//       }),

//       // 🔹 24F Double Cassette Solution
//       buildSolution({
//         cassetteName: "24F Double Cassette",
//         cassetteCapacity: 24,
//         customerRacks,
//         fibersPerRack,
//       }),
//     ],
//   };
// }

// module.exports = { calculateFiberSolution };


// const { CABLE_CATALOG} = require("./cableCatalog");




// const { getCable } = require("./cableCatalog");

// const STANDARD_CHASSIS_CAPACITY = 6;   // 1U
// const LARGE_CHASSIS_CAPACITY = 24;     // 4U

// // ==========================
// // Helpers
// // ==========================
// function getChassisSolution(cassettesPerRack) {
//   if (cassettesPerRack >= LARGE_CHASSIS_CAPACITY) {
//     return {
//       chassisType: "4U Chassis",
//       chassisCapacity: LARGE_CHASSIS_CAPACITY,
//       chassisPerRack: Math.ceil(cassettesPerRack / LARGE_CHASSIS_CAPACITY),
//     };
//   }

//   return {
//     chassisType: "1U Standard Chassis",
//     chassisCapacity: STANDARD_CHASSIS_CAPACITY,
//     chassisPerRack: Math.ceil(cassettesPerRack / STANDARD_CHASSIS_CAPACITY),
//   };
// }

// // ==========================
// // Solution Builder
// // ==========================
// function buildSolution({
//   cassetteName,
//   cassetteCapacity,
//   customerRacks,
//   fibersPerRack,
//   fiberType,
//   distanceIdfRack,
// }) {
//   const cassettesPerRack = Math.ceil(fibersPerRack / cassetteCapacity);
//   const { chassisType, chassisCapacity, chassisPerRack } =
//     getChassisSolution(cassettesPerRack);

//   const totalCableLength = Math.ceil(distanceIdfRack * customerRacks);

//   return {
//     cassetteType: cassetteName,
//     cassetteCapacity: `${cassetteCapacity}F`,

//     cableSolution: {
//       ...getCable(fiberType, fibersPerRack),
//       lengthPerRack: `${distanceIdfRack} m`,
//       totalLength: `${totalCableLength} m`,
//     },

//     perRackSolution: [
//       { name: cassetteName, quantity: cassettesPerRack },
//       {
//         name: chassisType,
//         quantity: chassisPerRack,
//         capacity: `${chassisCapacity} cassettes`,
//       },
//       { name: "Front Cable Manager", quantity: chassisPerRack },
//       { name: "Rear Cable Manager", quantity: chassisPerRack },
//     ],

//     totalSolution: [
//       { name: cassetteName, quantity: cassettesPerRack * customerRacks },
//       { name: chassisType, quantity: chassisPerRack * customerRacks },
//       { name: "Front Cable Manager", quantity: chassisPerRack * customerRacks },
//       { name: "Rear Cable Manager", quantity: chassisPerRack * customerRacks },
//     ],
//   };
// }

// // ==========================
// // Main Calculator
// // ==========================
// function calculateFiberSolution(
//   customerRacks,
//   fibersPerRack,
//   fiberType,
//   distanceIdfRack
// ) {
//   return {
//     input: {
//       customerRacks,
//       fibersPerRack,
//       fiberType,
//       distanceIdfRack,
//       totalCableLength: Math.ceil(distanceIdfRack * customerRacks),
//     },

//     solutions: [
//       buildSolution({
//         cassetteName: "12F Single Cassette",
//         cassetteCapacity: 12,
//         customerRacks,
//         fibersPerRack,
//         fiberType,
//         distanceIdfRack,
//       }),

//       buildSolution({
//         cassetteName: "24F Double Cassette",
//         cassetteCapacity: 24,
//         customerRacks,
//         fibersPerRack,
//         fiberType,
//         distanceIdfRack,
//       }),
//     ],
//   };
// }

// module.exports = { calculateFiberSolution };



// const { getCable } = require("./cableCatalog");
// const { getSpliceSolution } = require("./spliceSolutionSelector");

// const STANDARD_CHASSIS_CAPACITY = 6;   // 1U
// const LARGE_CHASSIS_CAPACITY = 24;     // 4U

// // ==========================
// // Helpers
// // ==========================
// function getChassisSolution(cassettesPerRack) {
//   if (cassettesPerRack >= LARGE_CHASSIS_CAPACITY) {
//     return {
//       chassisType: "4U Chassis",
//       chassisCapacity: LARGE_CHASSIS_CAPACITY,
//       chassisPerRack: Math.ceil(cassettesPerRack / LARGE_CHASSIS_CAPACITY),
//     };
//   }

//   return {
//     chassisType: "1U Standard Chassis",
//     chassisCapacity: STANDARD_CHASSIS_CAPACITY,
//     chassisPerRack: Math.ceil(cassettesPerRack / STANDARD_CHASSIS_CAPACITY),
//   };
// }

// // ==========================
// // Solution Builder
// // ==========================
// function buildSolution({
//   cassetteName,
//   cassetteCapacity,
//   customerRacks,
//   fibersPerRack,
//   fiberType,
//   distanceIdfRack,
// }) {
//   const cassettesPerRack = Math.ceil(fibersPerRack / cassetteCapacity);
//   const { chassisType, chassisCapacity, chassisPerRack } =
//     getChassisSolution(cassettesPerRack);

//   const totalCableLength = Math.ceil(distanceIdfRack * customerRacks);

//   return {
//     cassetteType: cassetteName,
//     cassetteCapacity: `${cassetteCapacity}F`,

//     cableSolution: {
//       ...getCable(fiberType, fibersPerRack),
//       lengthPerRack: `${distanceIdfRack} m`,
//       totalLength: `${totalCableLength} m`,
//     },

//     // 🔥 SPLICE SOLUTION ADDED HERE
//     spliceSolution: getSpliceSolution(fiberType, cassetteCapacity),

//     perRackSolution: [
//       { name: cassetteName, quantity: cassettesPerRack },
//       {
//         name: chassisType,
//         quantity: chassisPerRack,
//         capacity: `${chassisCapacity} cassettes`,
//       },
//       { name: "Front Cable Manager", quantity: chassisPerRack },
//       { name: "Rear Cable Manager", quantity: chassisPerRack },
//     ],

//     totalSolution: [
//       { name: cassetteName, quantity: cassettesPerRack * customerRacks },
//       { name: chassisType, quantity: chassisPerRack * customerRacks },
//       { name: "Front Cable Manager", quantity: chassisPerRack * customerRacks },
//       { name: "Rear Cable Manager", quantity: chassisPerRack * customerRacks },
//     ],
//   };
// }

// // ==========================
// // Main Calculator
// // ==========================
// function calculateFiberSolution(
//   customerRacks,
//   fibersPerRack,
//   fiberType,
//   distanceIdfRack
// ) {
//   return {
//     input: {
//       customerRacks,
//       fibersPerRack,
//       fiberType,
//       distanceIdfRack,
//       totalCableLength: Math.ceil(distanceIdfRack * customerRacks),
//     },

//     solutions: [
//       buildSolution({
//         cassetteName: "12F Single Cassette",
//         cassetteCapacity: 12,
//         customerRacks,
//         fibersPerRack,
//         fiberType,
//         distanceIdfRack,
//       }),

//       buildSolution({
//         cassetteName: "24F Double Cassette",
//         cassetteCapacity: 24,
//         customerRacks,
//         fibersPerRack,
//         fiberType,
//         distanceIdfRack,
//       }),
//     ],
//   };
// }

// module.exports = { calculateFiberSolution };

const { getCable } = require("./cableCatalog");
const { getSpliceSolution } = require("./spliceSolutionSelector");

const STANDARD_CHASSIS_CAPACITY = 6;   // 1U
const LARGE_CHASSIS_CAPACITY = 24;     // 4U

// ==========================
// Helpers
// ==========================
function getChassisSolution(cassettesPerRack) {
  if (cassettesPerRack >= LARGE_CHASSIS_CAPACITY) {
    return {
      chassisType: "4U Chassis",
      chassisCapacity: LARGE_CHASSIS_CAPACITY,
      chassisPerRack: Math.ceil(cassettesPerRack / LARGE_CHASSIS_CAPACITY),
    };
  }

  return {
    chassisType: "1U Standard Chassis",
    chassisCapacity: STANDARD_CHASSIS_CAPACITY,
    chassisPerRack: Math.ceil(cassettesPerRack / STANDARD_CHASSIS_CAPACITY),
  };
}

// ==========================
// Solution Builder
// ==========================
function buildSolution({
  cassetteName,
  cassetteCapacity,
  customerRacks,
  fibersPerRack,
  fiberType,
  distanceIdfRack,
  connectorType = "UPC", // 🔹 NEW
}) {
  const cassettesPerRack = Math.ceil(fibersPerRack / cassetteCapacity);
  const { chassisType, chassisCapacity, chassisPerRack } =
    getChassisSolution(cassettesPerRack);

  const totalCableLength = Math.ceil(distanceIdfRack * customerRacks);

  return {
    cassetteType: cassetteName,
    cassetteCapacity: `${cassetteCapacity}F`,
    connectorType: fiberType === "SingleMode" ? connectorType : null,

    cableSolution: {
      ...getCable(fiberType, fibersPerRack),
      lengthPerRack: `${distanceIdfRack} m`,
      totalLength: `${totalCableLength} m`,
    },

    // 🔥 SPLICE SOLUTION (UPC / APC aware)
    spliceSolution: getSpliceSolution(
      fiberType,
      cassetteCapacity,
      connectorType
    ),

    perRackSolution: [
      { name: cassetteName, quantity: cassettesPerRack },
      {
        name: chassisType,
        quantity: chassisPerRack,
        capacity: `${chassisCapacity} cassettes`,
      },
      { name: "Front Cable Manager", quantity: chassisPerRack },
      { name: "Rear Cable Manager", quantity: chassisPerRack },
    ],

    totalSolution: [
      { name: cassetteName, quantity: cassettesPerRack * customerRacks },
      { name: chassisType, quantity: chassisPerRack * customerRacks },
      { name: "Front Cable Manager", quantity: chassisPerRack * customerRacks },
      { name: "Rear Cable Manager", quantity: chassisPerRack * customerRacks },
    ],
  };
}

// ==========================
// Main Calculator
// ==========================
function calculateFiberSolution(
  customerRacks,
  fibersPerRack,
  fiberType,
  distanceIdfRack,
  connectorType = "UPC" // 🔹 NEW (SingleMode only)
) {
  return {
    input: {
      customerRacks,
      fibersPerRack,
      fiberType,
      distanceIdfRack,
      connectorType: fiberType === "SingleMode" ? connectorType : null,
      totalCableLength: Math.ceil(distanceIdfRack * customerRacks),
    },

    solutions: [
      buildSolution({
        cassetteName: "12F Single Cassette",
        cassetteCapacity: 12,
        customerRacks,
        fibersPerRack,
        fiberType,
        distanceIdfRack,
        connectorType,
      }),

      buildSolution({
        cassetteName: "24F Double Cassette",
        cassetteCapacity: 24,
        customerRacks,
        fibersPerRack,
        fiberType,
        distanceIdfRack,
        connectorType,
      }),
    ],
  };
}

module.exports = { calculateFiberSolution };
