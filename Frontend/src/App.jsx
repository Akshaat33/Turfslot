import { Navigate, Route, Routes } from "react-router-dom";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Payment from "./pages/Payment";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-200 sm:py-6">
      <main className="mx-auto min-h-screen w-full max-w-[400px] bg-gray-100 p-4 sm:min-h-0 sm:rounded-3xl sm:shadow-xl">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Booking />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}
