const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Member = require("./models/Member");
const Trainer = require("./models/Trainer");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Member.deleteMany({});
    await Trainer.deleteMany({});

    await Member.create({
      name: "Dhyani Patel",
      email: "dhyani@fitzone.com",
      phone: "9876543210",
      membershipType: "premium"
    });

    await Trainer.insertMany([
      {
        name: "Rahul Shah",
        specialization: "Strength Training",
        available: true
      },
      {
        name: "Neha Patel",
        specialization: "Yoga",
        available: true
      },
      {
        name: "Amit Mehta",
        specialization: "Cardio",
        available: false
      }
    ]);

    console.log("Seed data inserted");

    process.exit();
  } catch (error) {
    console.log("Seed error:", error.message);
    process.exit(1);
  }
};

seedData();