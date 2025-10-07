//schema
const mongoose = require('mongoose');
console.log("connected to");
// mongoose.connect(
//   "mongodb+srv://pranavvahuja:PRANahuja1234@cluster0.tbct1ny.mongodb.net/course-app"
// );
const Schema = mongoose.Schema;

const ObjectId = Schema.ObjectId;
const user = new Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    password: String,
})

const admin = new Schema({
  firstName: String,
  lastName: String,
    email: { type: String, unique: true },
  password: String,
});

const course = new Schema({
    title: String,
    description: String,
    imageUrl: String,
    price: Number,
    creatorId: ObjectId
})

const purchase = new Schema({
    courseId: ObjectId,
    userId: ObjectId
})

//we can also add references to the tablesxx

const UserModel = mongoose.model('UserModel', user);
const AdminModel = mongoose.model('AdminModel', admin);
const CourseModel = mongoose.model('CourseModel', course);
const PurchaseModel = mongoose.model('PurchaseModel', purchase);

module.exports = {
    UserModel, AdminModel, CourseModel, PurchaseModel
}
