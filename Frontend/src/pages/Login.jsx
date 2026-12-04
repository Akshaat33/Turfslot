import axios from "axios";
import { API } from "../api";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const url = isSignup
        ? `${API}/api/auth/signup`
        : `${API}/api/auth/login`;
      const res = await axios.post(url, data);

      localStorage.setItem("token", res.data.token);
      navigate(res.data.role === "owner" ? "/admin" : "/");
    } catch (error) {
      setMessage(error.response?.data?.message || "Server error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 py-8">
      <h1 className="text-3xl font-extrabold">{isSignup ? "Sign up" : "Sign in"}</h1>

      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: "Email is required" })}
        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3"
      />
      <p className="text-sm text-red-700">{errors.email?.message}</p>

      <input
        type="password"
        placeholder="Password"
        {...register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "At least 6 characters" },
        })}
        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3"
      />
      <p className="text-sm text-red-700">{errors.password?.message || message}</p>

      <button className="h-12 w-full rounded-xl bg-blue-700 font-semibold text-white">
        {isSignup ? "Create account" : "Sign in"}
      </button>
      <button type="button" onClick={() => setIsSignup(!isSignup)} className="h-11 w-full text-blue-700">
        {isSignup ? "Already have an account?" : "Create new account"}
      </button>
    </form>
  );
}
