//Way-1:

// const createCourseRoutes = (app) => {

//     app.get("/course/preview", (req, res) => {
//       res.json({
//         message: "displaying all the courses",
//       });
//     });

//     app.post("/course/purchase", (req, res) => {
//       res.json({
//         message: "when they want to purchase their course",
//       });
//     });

// }

// module.exports = {
//     createCourseRoutes: createCourseRoutes
// }

//Way-2:

const { Router } = require('express');
const courseRouter = Router();
const { PurchaseModel } = require('../db');
const { userAuthMiddleware } = require('../middlewares/userAuth');


//Router is a function that returns a router object

courseRouter.get('/purchase', userAuthMiddleware, async(req, res) => {
  const userId = req.userId;
  const courseId = req.body.courseId;

  await PurchaseModel.create({
    userId,
    courseId
  })
  res.json({
    message: "you have successfully purchased the course"
  })
})


courseRouter.get("/preview", async(req, res) => {
  const courses = await CourseModel.find({

  })
  res.json({
    message: "get me all the courses available on the website",
  });
});
module.exports = {
  courseRouter: courseRouter
}