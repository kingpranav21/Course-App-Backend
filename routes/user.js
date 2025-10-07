// Way-1
// const createUserRoutes = (app) => {
//     app.post("/user/signUp", (req, res) => {
//       res.json({
//         message: "user signed up",
//       });
//     });
//     app.post("/user/signIn", (req, res) => {
//       res.json({
//         message: "user signed in",
//       });
//     });

//     app.get("/user/purchases", (req, res) => {
//       res.json({
//         message: "courses that are purchased by the user",
//       });
//     });
// }

// module.exports = {
//     createUserRoutes : createUserRoutes
// }

// Way-2
const { Router } = require("express");
const userRouter = Router();
const { UserModel } = require("../db");
const { z } = require("zod");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { userAuthMiddlware } = require("../middlewares/userAuth");

require("dotenv").config();
console.log("JWT_USER_SECRET :", process.env.JWT_USER_SECRET);
// const { JWT_USER_SECRET } = require("../config");

require("dotenv").config();

//zod schema
const userSchema = z.object({
  firstName: z.string().min(1),
  secondName: z.string().min(1),
  email: z.string().min(6).max(100).email(),
  password: z.string().min(6),
});

userRouter.post("/signUp", async (req, res) => {
  // comments:
  // const firstName = req.body.firstName;
  // const secondName = req.body.secondName;
  // const email = req.body.email;
  // const password = req.body.password;

  //  OR

  //destructuring
  // const { firstName, secondName, email, password } = req.body;

  //  OR

  //adding zod schema validation

  //hash the password using salting bcrypt & enclose this in try/catch block
  try {
    const parseData = userSchema.safeParse(req.body);

    if (!parseData.success) {
      return res.status(400).json({
        message: "incorrect format",
        errors: parseData.error.errors,
      });
    }

    const { firstName, secondName, email, password } = parseData.data;

    const hashedPassword = await bcrypt.hash(password, 5);
    console.log(hashedPassword);

    const user = await UserModel.create({
      firstName,
      secondName,
      email,
      password: hashedPassword,
    });

    res.json({
      message: "User registered successfully!",
    });
  } catch (error) {
    console.error(error);
  }
});

userRouter.post("/signIn", async (req, res) => {
  const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });
  const parseData = loginSchema.safeParse(req.body);

  if (!parseData.success) {
    return res.status(400).json({
      message: "incorrect format",
      errors: parseData.error.errors,
    });
  }

  const { email, password } = parseData.data;

  const user = await UserModel.findOne({
    email,
  });

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(403).json({
      message: "Invalid Credentials",
    });
  }
  if (user) {
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_USER_SECRET
    );

    //do cookie based auth
  } else {
    res.status(403).json({
      message: "Incorrect Credentials",
    });
  }
  res.json({
    message: "user signed in",
  });
});

userRouter.get("/purchases", (req, res) => {
  res.json({
    message: "my purchases",
  });
});

module.exports = {
  userRouter: userRouter,
};
