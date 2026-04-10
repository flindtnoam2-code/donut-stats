import { Link } from "react-router-dom";

export default function PlayerCard({ username, views, rank }) {
  return (
    <Link
      to={`/player/${username}`}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px",
        borderRadius: "12px",
        background: "#f8fafc",
        marginBottom: "10px",
        textDecoration: "none",
        color: "#1e293b",
      }}
    >
      {/* LEFT */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span
          style={{
            background: "#e2e8f0",
            padding: "6px 10px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          #{rank}
        </span>

        <img
          src={`https://mc-heads.net/avatar/${username}/40`}
          style={{ borderRadius: "8px" }}
        />

        <span style={{ fontWeight: "bold" }}>{username}</span>
      </div>

      {/* RIGHT */}
      <span style={{ color: "#2563eb", fontWeight: "bold" }}>
        {views.toLocaleString()} views
      </span>
    </Link>
  );
}