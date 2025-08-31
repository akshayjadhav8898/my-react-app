const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const xss = require("xss-clean");
const hpp = require("hpp");
var cookieParser = require("cookie-parser");
const mongoSantize = require("express-mongo-sanitize");

const commonRouter = require("./routers/commonRouter");
const authRouter = require("./routers/authRouter");
const adminRouter = require("./routers/adminRouter");
const clientRouter = require("./routers/clientRouter");

const { globalErrorHandler } = require("./controllers/errorController");

const AppError = require("./utils/appError");
const { authenticate, hasPermission } = require("./controllers/authController");
const Client = require("./models/client");
const ClientVisit = require("./models/clientVisits");
const vendorRouter = require("./routers/vendorRouter");

const app = express();

// SET SECURITY HTTP HEADERS
app.use(helmet());

//BODY PARSER, READING DATA FROM BODY INTO req.body
app.use(express.json());

app.use(cors());

app.options("*", cors());

//DATA SANITIZATION AGAINST NOSQL QUERY INJECTION
// app.use(mongoSantize());

//DATAT SANITIZATION AGAINST XSS
app.use(xss());
app.use(cookieParser());

//SERVING STATIC FILES
app.use(express.static(`${__dirname}/../static`));

// HTTP PREVENT PARAMETER POLLUTION
app.use(
  hpp({
    whitelist: [],
  })
);

//TEST MIDDLEWARE

app.get("/", (req, res) => {
  res.status(200).json({ message: "App is running." });
});

// { timeStamp: '10/1/2024 16:32:44'
//   mail: 'mail@client.com',
//   dateOfVisit: '10/30/2024',
//   visitRemark: 'Remark',
//   visitedBy: 'visited By',
//   feedback: 'feedback123',
//   visitOutcome: 'visist outcome' }
//CREATING ENTRY OF CLIENT VISITS
app.post("/client/formData", async (req, res) => {
  try {
    let latestFormData = req.body; // Save the latest form data
    const formMail = latestFormData.mail;

    //find out the clinet by thair mail
    const client = await Client.findOne({ email: formMail });
    const clientId = client?._id;

    if (clientId) {
      //add clientId in the latestFormdata
      latestFormData.clientId = clientId;
      //create an entry in the db
      const response = await ClientVisit.create(latestFormData);
      res.status(200).json({ message: "Success", data: response });
    } else {
      const response = await ClientVisit.create(latestFormData);
      res.status(200).json({ message: "Success", data: response });
    }
  } catch (e) {
    console.log(e);
    res.status(201).json({ message: "Error while creating client Visit" });
  }
});

// ROUTERS
app.use("/common", authenticate, commonRouter);
app.use("/auth", authRouter); //login
app.use("/admin", authenticate, hasPermission, adminRouter);
app.use("/client", authenticate, clientRouter);
app.use("/vendor", vendorRouter);

// Catch All Route (NOT FOUND)
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl}`));
});

// Global Error handling
app.use(globalErrorHandler);

module.exports = app;
