// const SPLICE_SOLUTION_CATALOG = {
//     singlemode: {
//       single: [
//         {
//           description: "Single cassette splice solution – Single Mode",
//           items: [
//             {
//               materialId: "85115852",
//               partNumber: "ISS-06-LCUD-00-0000-SM-04-H1S0",
//               description:"IANOS splicing single module, 6 x LCd UPC SM, 12 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code"
//             },
//             {
//               materialId: "85102690",
//               partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
//               description:"IANOS 1U chassis, capacity up to 12 modules, 72 ports"
//             },
//             {
//               materialId: "85108769",
//               partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
//               description:"IANOS cable manager front, 1U"
//             },
//             {
//               materialId: "85069474",
//               partNumber: "IANOS-REAR-CABLE-MGR-1U-T5",
//               description:"IANOS rear cable manager, 4U, grey"
//             },
//           ],
//         },
//       ],
  
//       double: [
//         {
//           description: "Double cassette splice solution – Single Mode",
//           items: [
//             {
//               materialId: "85072934",
//               partNumber: "ISD-12-LCUD-00-0000-SM-04-H1S0",
//               description:"IANOS splicing double module, 12 x LCd UPC SM, 24 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code"
//             },
//             {
//               materialId: "85102690",
//               partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
//               description:"IANOS 1U chassis, capacity up to 12 modules, 72 ports"
//             },
//             {
//               materialId: "85108769",
//               partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
//                description:"IANOS cable manager front, 1U"
//             },
//             {
//               materialId: "85069473",
//               partNumber: "IANOS-REAR-CABLE-MGR-1U-T4",
//                description:"IANOS rear cable manager, 4U, grey"
//             },
//           ],
//         },
//       ],
//     },
  
//     multimode: {
//       single: [
//         {
//           description: "Single cassette splice solution – Multimode",
//           items: [
//             {
//               materialId: "85072937",
//               partNumber: "ISD-12-LCMD-00-0000-O4-04-H1L0",
//               description:"IANOS splicing double module, 12 x LCd OM4, 24 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code"
//             },
//             {
//               materialId: "85102690",
//               partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
//                description:"IANOS 1U chassis, capacity up to 12 modules, 72 ports"
//             },
//             {
//               materialId: "85108769",
//               partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
//                description:"IANOS cable manager front, 1U"
//             },
//             {
//               materialId: "85069473",
//               partNumber: "IANOS-REAR-CABLE-MGR-1U-T4",
//                description:"IANOS rear cable manager, 4U, grey"
//             },
//           ],
//         },
//       ],
  
//       double: [
//         {
//           description: "Double cassette splice solution – Multimode",
//           items: [
//             {
//               materialId: "85115850",
//               partNumber: "ISS-06-LCMD-00-0000-O4-04-H1L0",
//               description:"IANOS splicing single module, 6 x LCd OM4, 12 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code"
//             },
//             {
//               materialId: "85102690",
//               partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
//                description:"IANOS 1U chassis, capacity up to 12 modules, 72 ports"
//             },
//             {
//               materialId: "85108769",
//               partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
//                description:"IANOS cable manager front, 1U"
//             },
//             {
//               materialId: "85069474",
//               partNumber: "IANOS-REAR-CABLE-MGR-1U-T5",
//                description:"IANOS rear cable manager, 4U, grey"
//             },
//           ],
//         },
//       ],
//     },
//   };
//   function getSpliceSolutions(fiberType) {
//     const key =
//       fiberType.toLowerCase() === "singlemode" ? "singlemode" : "multimode";
  
//     return SPLICE_SOLUTION_CATALOG[key] || null;
//   }
  
//   module.exports = { SPLICE_SOLUTION_CATALOG, getSpliceSolutions };
const SPLICE_SOLUTION_CATALOG = {
  singlemode: {
    UPC: {
      single: [
        {
          description: "Single cassette splice solution – Single Mode UPC",
          items: [
            {
              materialId: "85115852",
              partNumber: "ISS-06-LCUD-00-0000-SM-04-H1S0",
              description:
                "IANOS splicing single module, 6 x LCd UPC SM, 12 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
            },
            {
              materialId: "85102690",
              partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
              description:
                "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
            },
            {
              materialId: "85108769",
              partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
              description: "IANOS cable manager front, 1U",
            },
            {
              materialId: "85069474",
              partNumber: "IANOS-REAR-CABLE-MGR-1U-T5",
              description: "IANOS rear cable manager, 4U, grey",
            },
          ],
        },
      ],

      double: [
        {
          description: "Double cassette splice solution – Single Mode UPC",
          items: [
            {
              materialId: "85072934",
              partNumber: "ISD-12-LCUD-00-0000-SM-04-H1S0",
              description:
                "IANOS splicing double module, 12 x LCd UPC SM, 24 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
            },
            {
              materialId: "85102690",
              partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
              description:
                "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
            },
            {
              materialId: "85108769",
              partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
              description: "IANOS cable manager front, 1U",
            },
            {
              materialId: "85069473",
              partNumber: "IANOS-REAR-CABLE-MGR-1U-T4",
              description: "IANOS rear cable manager, 4U, grey",
            },
          ],
        },
      ],
    },

    APC: {
      single: [
        {
          description: "Single cassette splice solution – Single Mode APC",
          items: [
            {
              materialId: "85115854",
              partNumber: "ISS-06-LCAD-00-0000-SM-04-H1S0",
              description:
                "IANOS splicing single module, 6 x LCd APC SM, 12 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
            },
            {
              materialId: "85102690",
              partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
              description:
                "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
            },
            {
              materialId: "85108769",
              partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
              description: "IANOS cable manager front, 1U",
            },
            {
              materialId: "85069474",
              partNumber: "IANOS-REAR-CABLE-MGR-1U-T5",
              description: "IANOS rear cable manager, 4U, grey",
            },
          ],
        },
      ],

      double: [
        {
          description: "Double cassette splice solution – Single Mode APC",
          items: [
            {
              materialId: "85072935",
              partNumber: "ISD-12-LCAD-00-0000-SM-04-H1S0",
              description:
                "IANOS splicing double module, 12 x LCd APC SM, 24 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
            },
            {
              materialId: "85102690",
              partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
              description:
                "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
            },
            {
              materialId: "85108769",
              partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
              description: "IANOS cable manager front, 1U",
            },
            {
              materialId: "85069473",
              partNumber: "IANOS-REAR-CABLE-MGR-1U-T4",
              description: "IANOS rear cable manager, 4U, grey",
            },
          ],
        },
      ],
    },
  },

  multimode: {
    single: [
      {
        description: "Single cassette splice solution – Multimode",
        items: [
          {
            materialId: "85072937",
            partNumber: "ISD-12-LCMD-00-0000-O4-04-H1L0",
            description:
              "IANOS splicing double module, 12 x LCd OM4, 24 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
          },
          {
            materialId: "85102690",
            partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
            description:
              "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
          },
          {
            materialId: "85108769",
            partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
            description: "IANOS cable manager front, 1U",
          },
          {
            materialId: "85069473",
            partNumber: "IANOS-REAR-CABLE-MGR-1U-T4",
            description: "IANOS rear cable manager, 4U, grey",
          },
        ],
      },
    ],

    double: [
      {
        description: "Double cassette splice solution – Multimode",
        items: [
          {
            materialId: "85115850",
            partNumber: "ISS-06-LCMD-00-0000-O4-04-H1L0",
            description:
              "IANOS splicing single module, 6 x LCd OM4, 12 pigtails, heatshrink splice protectors ø1.5 mm, protectors included, TIA colour code",
          },
          {
            materialId: "85102690",
            partNumber: "IANOS-STD-CHASSIS-FLX-1U-2G-T4",
            description:
              "IANOS 1U chassis, capacity up to 12 modules, 72 ports",
          },
          {
            materialId: "85108769",
            partNumber: "IANOS-CABLE-MANAGER-FRONT-1U",
            description: "IANOS cable manager front, 1U",
          },
          {
            materialId: "85069474",
            partNumber: "IANOS-REAR-CABLE-MGR-1U-T5",
            description: "IANOS rear cable manager, 4U, grey",
          },
        ],
      },
    ],
  },
};

/* ------------------- HELPER ------------------- */
function getSpliceSolutions(fiberType, connectorType = "UPC") {
  const typeKey =
    fiberType.toLowerCase() === "singlemode" ? "singlemode" : "multimode";

  if (typeKey === "singlemode") {
    return SPLICE_SOLUTION_CATALOG.singlemode[connectorType] || null;
  }

  return SPLICE_SOLUTION_CATALOG.multimode || null;
}

module.exports = {
  SPLICE_SOLUTION_CATALOG,
  getSpliceSolutions,
};

    