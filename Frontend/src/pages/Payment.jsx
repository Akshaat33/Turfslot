import axios from "axios";
import { API } from "../api";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const booking = useLocation().state;
  const token = localStorage.getItem("token");

  if (!token || !booking) return <Navigate to="/" />;

  const pay = async () => {
    try {
      await axios.post(`${API}/api/bookings`, booking, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/", { replace: true, state: { message: "Booking confirmed" } });
    } catch (error) {
      const message = error.response?.data?.message || "Server error";
      navigate("/", { replace: true, state: { message } });
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold">Demo payment</h1>
      <p className="rounded-2xl bg-white p-4">
        {booking.date}, {booking.hour}:00 · ₹{booking.price}
      </p>
      <p className="text-sm">No real money. No card details needed.</p>
      <button onClick={pay} className="h-12 w-full rounded-xl bg-blue-700 font-semibold text-white">
        Pay (demo)
      </button>
      <button onClick={() => navigate("/")} className="h-11 w-full text-blue-700">
        Back
      </button>
    </div>
  );
}
