import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!username) return;
    navigate(`/player/${username}`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] page-transition">

      <h1 className="text-4xl font-bold text-white mb-6">
        🔍 Player Finder
      </h1>

      <div className="glass p-6 rounded-2xl">

        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username..."
          className="w-80 px-6 py-3 rounded-full bg-black/40 text-white outline-none border border-white/10 focus:border-blue-400"
        />

        <button
          onClick={handleSearch}
          className="mt-4 w-full py-3 rounded-full bg-blue-500 text-white hover-pop"
        >
          Search
        </button>

      </div>
    </div>
  );
}