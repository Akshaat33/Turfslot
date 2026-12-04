import { useNavigate } from "react-router-dom";

export default function Header({ title }) {
  const navigate = useNavigate();

  const signOut = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="mb-4 flex items-center justify-between">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <button onClick={signOut} className="h-11 text-sm font-semibold text-blue-700">
        Sign out
      </button>
    </header>
  );
}
