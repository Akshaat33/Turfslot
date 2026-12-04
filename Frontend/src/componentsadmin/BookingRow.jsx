export default function BookingRow({ booking, onCancel }) {
  return (
    <li className="flex items-center justify-between rounded-2xl bg-white p-4 text-sm">
      <div>
        <p className="font-bold">{booking.date}, {booking.hour}:00</p>
        <p>{booking.name}</p>
        <p>{booking.phone} · ₹{booking.price}</p>
      </div>
      <button
        onClick={() => onCancel(booking.id)}
        className="h-11 rounded-xl border border-red-700 px-3 font-semibold text-red-700"
      >
        Cancel
      </button>
    </li>
  );
}
