function Navbar({ onLogout }) {
  return (
    <div className="w-full bg-gradient-to-r from-indigo-900 to-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      
      <div>
        <h1 className="text-xl font-bold tracking-wide">
          Task Dashboard
        </h1>
        <p className="text-xs text-gray-300">
          Secure task manager
        </p>
      </div>

      <button
        onClick={onLogout}
        className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition"
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;
