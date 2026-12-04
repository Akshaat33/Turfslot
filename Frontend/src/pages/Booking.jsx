import axios from "axios";
import { API } from "../api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Booking() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const today = new Date().toLocaleDateString("en-CA"); // 2026-12-05 format
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState(location.state?.message || "");

  // get slots whenever date changes
  useEffect(() => {
    if (!token || !date) return;
    axios
      .get(`${API}/api/bookings/slots?date=${date}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setSlots(res.data))
      .catch((error) => setMessage(error.response?.data?.message || "Server error"));
  }, [date, token]);

  // get my bookings once
  useEffect(() => {
    if (!token) return;
    axios
      .get(`${API}/api/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBookings(res.data))
      .catch((error) => setMessage(error.response?.data?.message || "Server error"));
  }, [token]);

  if (!token) return <Navigate to="/login" />;

  const onSubmit = (data) => {
    if (!selected) {
      setMessage("Pick a slot first");
      return;
    }
    navigate("/payment", {
      state: { ...data, date, hour: selected.hour, price: selected.price },
    });
  };

  return (
    <div className="space-y-4">
      <Header title="Book a slot" />
      <p className="text-sm font-semibold">{message}</p>

      <input
        type="date"
        min={today}
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setSelected(null);
          setSlots([]);
        }}
        className="h-12 w-full rounded-xl bg-white px-3"
      />

      <div className="grid grid-cols-3 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.hour}
            disabled={slot.booked || slot.past}
            onClick={() => setSelected(slot)}
            className={`h-14 rounded-xl text-sm disabled:bg-slate-300 disabled:text-slate-600 ${
              selected?.hour === slot.hour ? "bg-blue-700 text-white" : "bg-white"
            }`}
          >
            {slot.hour}:00
            <br />
            {slot.booked ? "Booked" : slot.past ? "Past" : `₹${slot.price}`}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        <input
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
          className="h-12 w-full rounded-xl bg-white px-3"
        />
        <p className="text-sm text-red-700">{errors.name?.message}</p>

        <input
          placeholder="Phone"
          {...register("phone", {
            required: "Phone is required",
            pattern: { value: /^\d{10}$/, message: "Enter 10 digits" },
          })}
          className="h-12 w-full rounded-xl bg-white px-3"
        />
        <p className="text-sm text-red-700">{errors.phone?.message}</p>

        <button className="h-12 w-full rounded-xl bg-blue-700 font-semibold text-white">
          Confirm booking
        </button>
      </form>

      <h2 className="text-lg font-bold">My bookings</h2>
      <ul className="space-y-2">
        {bookings.map((b) => (
          <li key={b.id} className="rounded-2xl bg-white p-4 text-sm">
            {b.date}, {b.hour}:00 · {b.name} · ₹{b.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
