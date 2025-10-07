require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const { default: mongoose } = require("mongoose");

const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require("./routes/admin");

const app = express();
app.use(express.json())
//to format our code , we are writing routes in separate folders

// way-1
// createCourseRoutes(app);
// createUserRoutes(app);

// for user
// way-2
app.use("/user", userRouter);
app.use("/course", courseRouter);

//for admin
app.use("/admin", adminRouter);

// const userAuth = (req, res, next) => {

// }
// const adminAuth = (req, res, next) => {

// };
console.log("MONGO_URI =", process.env.MONGO_URI);

const main = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(3000);
  console.log("app listening on PORT 3000");
};
main();
