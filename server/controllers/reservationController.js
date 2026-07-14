const Reservation = require('../models/Reservation');

const createReservation = async (req, res) => {
  try {
    const { fullName, phone, email, date, time, guests, specialRequests } = req.body;

    if (!fullName || !phone || !email || !date || !time || !guests) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    // Basic date validation (should not be in the past)
    const today = new Date().toISOString().split('T')[0];
    if (date < today) {
      return res.status(400).json({ message: 'Reservation date cannot be in the past.' });
    }

    const reservation = await Reservation.create({
      fullName,
      phone,
      email,
      date,
      time,
      guests: Number(guests),
      specialRequests: specialRequests || '',
      status: 'Pending',
      user: req.user ? req.user.id : null
    });

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating reservation.', error: error.message });
  }
};

const getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching your reservations.', error: error.message });
  }
};

const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({});
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching reservations list.', error: error.message });
  }
};

const updateReservationStatus = async (req, res) => {
  try {
    const { status, tableNumber } = req.body;
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found.' });
    }

    const updateObj = { status };
    if (tableNumber !== undefined) {
      updateObj.tableNumber = tableNumber;
    }

    const updated = await Reservation.findByIdAndUpdate(req.params.id, updateObj, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating reservation status.', error: error.message });
  }
};

module.exports = {
  createReservation,
  getUserReservations,
  getAllReservations,
  updateReservationStatus
};
