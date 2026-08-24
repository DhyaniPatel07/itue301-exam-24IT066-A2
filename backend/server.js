const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

const Member = require("./models/Member");
const Trainer = require("./models/Trainer");
const ClassBooking = require("./models/ClassBooking");

const requestLogger = require("./middleware/requestLogger");
const authGuard = require("./middleware/authGuard");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

/* MongoDB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) =>
    console.log("MongoDB error:", error.message)
  );

/* Test */
app.get("/", (req, res) => {
  res.json({
    message: "FitZone API is running"
  });
});

/* LOGIN */
app.post("/api/v1/auth/login", async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    const member = await Member.findOne({ email });

    if (!member) {
      return res.status(401).json({
        success: false,
        message: "Member not found"
      });
    }

    const token = jwt.sign(
      {
        memberId: member._id,
        role: "member"
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(200).json({
      success: true,
      token,
      member,
      role: "member"
    });
  } catch (error) {
    next(error);
  }
});

/* TRAINERS */
app.get("/api/v1/trainers", async (req, res, next) => {
  try {
    const trainers = await Trainer.find();

    res.status(200).json({
      success: true,
      trainers
    });
  } catch (error) {
    next(error);
  }
});

/* CREATE BOOKING */
app.post(
  "/api/v1/bookings",
  authGuard,
  async (req, res, next) => {
    try {
      const {
        trainerId,
        className,
        date,
        timeSlot
      } = req.body;

      const booking = new ClassBooking({
        memberId: req.member.memberId,
        trainerId,
        className,
        date,
        timeSlot
      });

      const savedBooking = await booking.save();

      res.status(201).json({
        success: true,
        message: "Booking created successfully",
        booking: savedBooking
      });
    } catch (error) {
      next(error);
    }
  }
);

/* MY BOOKINGS */
app.get(
  "/api/v1/bookings/my",
  authGuard,
  async (req, res, next) => {
    try {
      const bookings = await ClassBooking.find({
        memberId: req.member.memberId
      })
        .populate("memberId", "name email")
        .populate("trainerId", "name specialization");

      res.status(200).json({
        success: true,
        bookings
      });
    } catch (error) {
      next(error);
    }
  }
);

/* UPDATE STATUS */
app.patch(
  "/api/v1/bookings/:id/status",
  authGuard,
  async (req, res, next) => {
    try {
      const { status } = req.body;

      const booking =
        await ClassBooking.findByIdAndUpdate(
          req.params.id,
          { status },
          {
            new: true,
            runValidators: true
          }
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found"
        });
      }

      res.status(200).json({
        success: true,
        booking
      });
    } catch (error) {
      next(error);
    }
  }
);

/* GLOBAL ERROR HANDLER */
app.use((err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map(
        (e) => e.message
      )
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate value already exists"
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

/* SERVER */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});