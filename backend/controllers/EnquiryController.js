const Enquiry = require("../models/Enquiry");
const { generateExcelFromDB } = require("../utils/enquiryExcel");
const { calculateFiberSolution } = require("../utils/fiberSolutionCalculator");
/**
 * @desc    Create new enquiry
 * @route   POST /api/enquiries
 */


// const createEnquiry = async (req, res) => {
//   try {
//     const { no_of_racks, No_of_fiber } = req.body;

//     // 🔹 Convert fibers (dropdown value may be string)
//     const fibersPerRack = Number(No_of_fiber);

//     // 🔹 Calculate solution
//     const solution = calculateFiberSolution(
//       Number(no_of_racks),
//       fibersPerRack,
     
//     );

//     // 🔹 Save enquiry + calculated solution
//     const enquiry = await Enquiry.create({
//       ...req.body,
//       solution, // store solution in DB (recommended)
//     });

//     // 🔹 Keep Excel logic
//     await generateExcelFromDB();

//     res.status(201).json({
//       success: true,
//       data: enquiry,
//       solution, // also return solution to frontend
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };



/**
 * @desc    Create new enquiry
 * @route   POST /api/enquiries
 */
const createEnquiry = async (req, res) => {
  try {
    console.log(req.body);

    const {
      no_of_racks,
      No_of_fiber,
      fiber_type,
      distance_idf_rack,
      connector_type,
    } = req.body;

    // 🔹 Type safety
    const customerRacks = Number(no_of_racks);
    const fibersPerRack = Number(No_of_fiber);
    const distanceIdfRack = Number(distance_idf_rack);

    // 🔹 Calculate solution (NOW includes cable length)
    const solution = calculateFiberSolution(
      customerRacks,
      fibersPerRack,
      fiber_type,
      distanceIdfRack,
      connector_type
    );

    // 🔹 Save enquiry + calculated solution
    const enquiry = await Enquiry.create({
      ...req.body,
      solution,
    });

    // 🔹 Keep Excel logic unchanged
    await generateExcelFromDB();

    res.status(201).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createEnquiry,
};


/**
 * 
 * @desc    Get all enquiries
 * @route   GET /api/enquiries
 */
const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Get single enquiry by ID
 * @route   GET /api/enquiries/:id
 */
const getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid enquiry ID",
    });
  }
};

/**
 * @desc    Update enquiry
 * @route   PUT /api/enquiries/:id
 */
// const updateEnquiry = async (req, res) => {
//   try {
//     const enquiry = await Enquiry.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!enquiry) {
//       return res.status(404).json({
//         success: false,
//         message: "Enquiry not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: enquiry,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


const updateEnquiry = async (req, res) => {
  try {
    const {
      no_of_racks,
      No_of_fiber,
      fiber_type,
      distance_idf_rack,
    } = req.body;

    let updatedData = { ...req.body };

    // 🔁 Recalculate solution ONLY if relevant fields change
    if (
      no_of_racks !== undefined ||
      No_of_fiber !== undefined ||
      fiber_type !== undefined ||
      distance_idf_rack !== undefined
    ) {
      const customerRacks = Number(no_of_racks);
      const fibersPerRack = Number(No_of_fiber);
      const distanceIdfRack = Number(distance_idf_rack);

      updatedData.solution = calculateFiberSolution(
        customerRacks,
        fibersPerRack,
        fiber_type,
        distanceIdfRack
      );
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Delete enquiry
 * @route   DELETE /api/enquiries/:id
 */
const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid enquiry ID",
    });
  }
};

module.exports = {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
};
