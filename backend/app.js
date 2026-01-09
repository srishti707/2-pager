const dotenv = require("dotenv");
const mongoose = require("mongoose");
const express = require("express");
const cors=require("cors");
dotenv.config();

const enquiryRoutes = require("./routes/EnquiryRoute");
const customerEnquiryRoutes=require("./routes/CustomerEnquiryRoute");
const preTermedConnectionRoutes = require("./routes/PreTermedConnectionRoute");




const app = express();
app.use(cors());
app.use(express.json());

const dbString = process.env.MONGODB_URI;
mongoose
  .connect(dbString)
  .then(() => console.log("Successfully connected to db"))
  .catch((err) => console.error(err));

/* API routes FIRST */
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/customerEnquiry",customerEnquiryRoutes);
app.use("/api/pre-termed-connection", preTermedConnectionRoutes);

/* Root route LAST */

app.get("/", (req, res) => {
  res.send("Welcome to the server");
});

app.listen(3003, () => {
  console.log("Server running on port 3003");
});
