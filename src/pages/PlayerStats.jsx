import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Flame } from "lucide-react";
import PlayerCard from "../components/PlayerCard";

const players = [
  { username: "Drdonutt", views: 12400 },
  { username: "Ikeacpvp", views: 9800 },
  { username: "Hulpic", views: 5600 },
  { username: "itzmedr", views: 4300 },
  { username: "ItsZanthrax", views: 3100 },
];

export default function PlayerStats() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh", padding: "40px" }}>
      
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "50px", fontWeight: "bold", color: "#1e40af" }}>
          Player Stats
        </h1>
        <p style={{ color: "#64748b" }}>
          Search any player to view stats
        </p>
      </div>

      {/* SEARCH */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username..."
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              fontSize: "16px",
            }}
          />

          <button
            onClick={() => {
              if (username.trim()) {
                navigate(`/player/${username.trim()}`);
              }
            }}
            style={{
              background: "#2563eb",
              color: "white",
              padding: "14px 20px",
              borderRadius: "12px",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            <Search />
          </button>
        </div>
      </div>

      {/* POPULAR */}
      <div
        style={{
          maxWidth: "600px",
          margin: "40px auto",
          background: "white",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Flame color="orange" />
          Popular Players
        </h2>

        <div style={{ marginTop: "20px" }}>
          {players.map((p, i) => (
            <PlayerCard
              key={p.username}
              username={p.username}
              views={p.views}
              rank={i + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}