import { useEffect, useState } from "react";
import axios from "axios";

function format(num) {
  num = Number(num);

  if (num >= 1e12) return (num / 1e12).toFixed(1) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(1) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(1) + "K";

  return num;
}

export default function Leaderboards() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/baltop")
      .then((res) => {
        setPlayers(res.data.result || []);
      })
      .catch(console.error);
  }, []);

  return (
    <div
      style={{
        background: "#f1f5ff",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          color: "#1e3a8a",
          fontWeight: "bold",
        }}
      >
        Baltop
      </h1>

      <div
        style={{
          maxWidth: "800px",
          margin: "30px auto",
          background: "white",
          borderRadius: "20px",
          padding: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        }}
      >
        {players.map((p, i) => (
          <div
            key={p.username}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px",
              borderBottom: "1px solid #eee",
              fontSize: "18px",
            }}
          >
            {/* LEFT */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {/* PLAYER HEAD */}
              <img
                src={`https://mc-heads.net/avatar/${p.username}/32`}
                alt={p.username}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                }}
              />

              <span style={{ color: "#1e3a8a", fontWeight: "600" }}>
                #{i + 1} {p.username}
              </span>
            </div>

            {/* MONEY */}
            <span
              style={{
                color: "#2563eb",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              ${format(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}