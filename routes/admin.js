const { Router } = require('express');
const adminRouter = Router();
const { AdminModel, CourseModel } = require('../db');
const jwt = require('jsonwebtoken');
// const { JWT_ADMIN_SECRET } = require('../config');
const { adminAuthMiddleware } = require('../middlewares/adminAuth');
require('dotenv').config();


adminRouter.post('/SignUp', async (req, res) => {
    const firstName = req.body.firstName;
    const secondName = req.body.secondName;
    const email = req.body.email;
    const password = req.body.password;

    await AdminModel.create({
        firstName: firstName,
        secondName: secondName,
        email: email,
        password: password
    })

    res.json({
        message:"admin signed up"
    })
})

adminRouter.post('/signIn', async (req, res) => {

    const email = req.body.email;
    const password = req.body.password;

    const user = await AdminModel.findOne({
        email: email,
        password: password
    })

    if (user) {
        //if there is user , then generate a token for him
        const token = jwt.sign({ id: user._id }, process.env.JWT_ADMIN_SECRET);
        res.json({
          message: "admin signed in",
          token,
        });
    } else {
        res.status(403).json({
            message: "Incorrect Credentials"
        })
    }

})

adminRouter.post('/createCourse', adminAuthMiddleware, async (req, res) => {
    
    // const title = req.body.title;
    // const description = req.body.description;
    // const thumbnailUrl = req.body.thumbnailUrl;
    // const price = req.body.price;
    const adminId = req.userId;

    const { title, description, imageUrl, price } = req.body;


    //replace this with logic to upload image directly
    // await CourseModel.create({
    //     title, description, imageUrl, price, adminId
    // })

    const course = await CourseModel.create({
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        creatorId: adminId
    })

    res.json({
        message: "course created",
        courseId: course._id
    })
})

adminRouter.put('/updateCourse', adminAuthMiddleware, async(req, res) => {
    const adminId = req.userId;

    const { title, description, imageUrl, price, courseId} = req.body;

    
        //first argument is filter, second argument is update the fields
        const course = await CourseModel.updateOne({
            _id: courseId,
            creatorId: adminId
        }, {
            title: title,
            description: description,
            imageUrl: imageUrl,
            price: price
        })
        res.json({
            message: "course updated",
            courseId: course._id
        })
    
})

adminRouter.get('/courses/bulk',adminAuthMiddleware,async (req, res) => {
    const adminId = req.userId;
    const courses = await CourseModel.find({
        creatorId: adminId
    })
    res.json({
        message: "list of all the courses",
        courses
    })
})

module.exports = {
    adminRouter: adminRouter
}