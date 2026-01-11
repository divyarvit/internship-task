import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", res.data.token);

        toast.success("Login successful 🎉");

        setTimeout(() => {
            window.location.href = "/dashboard";
        }, 1000);
    } catch (err) {
        toast.error("Invalid email or password ❌");
    }
    };


  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 text-white p-8 rounded-xl shadow-xl w-full max-w-sm">
        
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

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
          onClick={handleLogin}
          className="w-full bg-blue-500 py-2 rounded font-semibold hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-400 mt-4">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-400 hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
