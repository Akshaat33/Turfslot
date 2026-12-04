import db from "../config/db.js";

export async function getBookedHours(date) {
  const result = await db.query(
    "SELECT hour FROM bookings WHERE date = $1 AND status = 'confirmed'",
    [date]
  );
  return result.rows.map((row) => row.hour);
}

export async function getAllBookings() {
  const result = await db.query(
    "SELECT * FROM bookings WHERE status = 'confirmed' ORDER BY date, hour"
  );
  return result.rows;
}

export async function getUserBookings(userId) {
  const result = await db.query(
    "SELECT * FROM bookings WHERE status = 'confirmed' AND user_id = $1 ORDER BY date, hour",
    [userId]
  );
  return result.rows;
}

export async function createBooking(userId, date, hour, name, phone, price) {
  await db.query(
    "INSERT INTO bookings (user_id, date, hour, name, phone, price) VALUES ($1, $2, $3, $4, $5, $6)",
    [userId, date, hour, name, phone, price]
  );
}

export async function cancelBookingById(id) {
  await db.query("UPDATE bookings SET status = 'cancelled' WHERE id = $1", [id]);
}
