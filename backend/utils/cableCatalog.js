const CABLE_CATALOG = {
    singlemode: {
      12: {
        partNumber: "85137705",
        partCode: "12-E9A2/(ZN)HH-E20#B",
        description:
          "Optipack double jacket trunk cable Ø4.0 mm, 12xSM G.657.A2, LSFH Yellow, CPR B",
      },
      24: {
        partNumber: "85092254",
        partCode: "24-12E9A2/(ZN)SNH-E20#B",
        description:
          "Optipack breakout cable Ø6.6 mm / 2.0 mm, 24xSM G.657.A2, LSFH Yellow, CPR B",
      },
      48: {
        partNumber: "85089314",
        partCode: "48-12E9A2/(ZN)SNH-E20#B",
        description:
          "Optipack breakout cable Ø6.6 mm / 2.0 mm, 48xSM G.657.A2, LSFH Yellow, CPR B",
      },
      72: {
        partNumber: "85092006",
        partCode: "72-12E9A2/(ZN)SNH-E20#B",
        description:
          "Optipack breakout cable Ø8.0 mm / 2.0 mm, 72xSM G.657.A2, LSFH Yellow, CPR B",
      },
      96: {
        partNumber: "85092007",
        partCode: "96-12E9A2/(ZN)SNH-E20#B",
        description:
          "Optipack breakout cable Ø9.2 mm / 2.0 mm, 96xSM G.657.A2, LSFH Yellow, CPR B",
      },
      144: {
        partNumber: "85089316",
        partCode: "144-12E9A2/(ZN)SNH-E20#B",
        description:
          "Optipack breakout cable Ø10.3 mm / 2.0 mm, 144xSM G.657.A2, LSFH Yellow, CPR B",
      },
    },
  
    multimode: {
      12: {
        partNumber: "85120659",
        partCode: "12-G50/(ZN)HH-L20-G#B",
        description:
          "Optipack double jacket trunk cable Ø4.0 mm, 12xOM4, LSFH Heather violet, CPR B",
      },
      24: {
        partNumber: "85093504",
        partCode: "24-12G50/(ZN)SNH-L20-G#B",
        description:
          "Optipack breakout cable Ø6.6 mm / 2.0 mm, 24xOM4, LSFH Heather violet, CPR B",
      },
      48: {
        partNumber: "85092256",
        partCode: "48-12G50/(ZN)SNH-L20-G#B",
        description:
          "Optipack breakout cable Ø6.6 mm / 2.0 mm, 48xOM4, LSFH Heather violet, CPR B",
      },
      72: {
        partNumber: "85111308",
        partCode: "72-12G50/(ZN)SNH-L20-G#B",
        description:
          "Optipack breakout cable Ø8.0 mm / 2.0 mm, 72xOM4, LSFH Heather violet, CPR B",
      },
      96: {
        partNumber: "85112192",
        partCode: "96-12G50/(ZN)SNH-L20-G#B",
        description:
          "Optipack breakout cable Ø9.2 mm / 2.0 mm, 96xOM4, LSFH Heather violet, CPR B",
      },
      144: {
        partNumber: "85092017",
        partCode: "144-12G50/(ZN)SNH-L20-G#B",
        description:
          "Optipack breakout cable Ø10.3 mm / 2.0 mm, 144xOM4, LSFH Heather violet, CPR B",
      },
    },
  };
  
  function getCable(fiberType, fiberCount) {
    const key =
      fiberType.toLowerCase() === "singlemode" ? "singlemode" : "multimode";
    return CABLE_CATALOG[key][fiberCount] || null;
  }
  
  module.exports = { getCable };
  