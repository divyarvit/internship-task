import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
        await axios.post("http://localhost:5000/api/auth/register", {
            name,
            email,
            password,
        });

        toast.success("Registration successful 🎉 Please login");

        setTimeout(() => {
            window.location.href = "/login";
        }, 1200);
    } catch (err) {
        toast.error("Registration failed ❌");
    }
    };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 text-white p-8 rounded-xl shadow-xl w-full max-w-sm">
        
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full bg-slate-700 text-white placeholder-gray-400 border border-slate-600 p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full bg-slate-700 text-white placeholder-gray-400 border border-slate-600 p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full bg-slate-700 text-white placeholder-gray-400 border border-slate-600 p-2 mb-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-blue-500 py-2 rounded font-semibold hover:bg-blue-600 transition"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-400 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;
