const Booking = require("../models/Booking");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Get All Bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate(
      "serviceId"
    );

    res.json(bookings);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Delete Booking
const deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Booking Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Update Booking Status
const updateBookingStatus = async (
  req,
  res
) => {
  try {
    const booking =
      await Booking.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    res.json(booking);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  createBooking,
  getBookings,
  deleteBooking,
  updateBookingStatus,
};