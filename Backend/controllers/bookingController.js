import {
  cancelBookingById,
  createBooking,
  getAllBookings,
  getBookedHours,
  getUserBookings,
} from "../models/bookingModel.js";

function getPrice(hour) {
  return hour < 17 ? 800 : 1200;
}

// slot time in India
function isPast(date, hour) {
  const start = new Date(`${date}T${String(hour).padStart(2, "0")}:00:00+05:30`);
  return start <= new Date();
}

function isValidDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(new Date(date));
}

export async function getSlots(req, res) {
  const { date } = req.query;
  if (!isValidDate(date)) {
    return res.status(400).json({ message: "Invalid date" });
  }

  const bookedHours = await getBookedHours(date);
  const slots = [];

  for (let hour = 6; hour <= 22; hour++) {
    slots.push({
      hour,
      price: getPrice(hour),
      booked: bookedHours.includes(hour),
      past: isPast(date, hour),
    });
  }

  res.json(slots);
}

export async function getBookings(req, res) {
  const bookings =
    req.user.role === "owner" ? await getAllBookings() : await getUserBookings(req.user.id);
  res.json(bookings);
}

export async function addBooking(req, res) {
  const { date, hour, name, phone } = req.body;

  if (!isValidDate(date) || !Number.isInteger(hour) || hour < 6 || hour > 22) {
    return res.status(400).json({ message: "Invalid slot" });
  }
  if (!name || !/^\d{10}$/.test(phone)) {
    return res.status(400).json({ message: "Enter name and 10 digit phone" });
  }
  if (isPast(date, hour)) {
    return res.status(400).json({ message: "This slot time has passed" });
  }

  try {
    await createBooking(req.user.id, date, hour, name, phone, getPrice(hour));
    res.status(201).json({ message: "Booking confirmed" });
  } catch (error) {
    // 23505 = unique index failed, so slot is already booked
    if (error.code === "23505") {
      return res.status(409).json({ message: "Slot already booked" });
    }
    throw error;
  }
}

export async function cancelBooking(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid booking" });
  }
  await cancelBookingById(id);
  res.json({ message: "Booking cancelled" });
}
