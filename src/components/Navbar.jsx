import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div
      style={{
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        padding: "12px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT SIDE */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          {/* 🔥 LOGO */}
          <img
            src="/logo.png"
            alt="logo"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
            }}
          />

          <div>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "16px",
                color: "#1e3a8a",
              }}
            >
              Zypher Stats
            </div>

            <div
              style={{
                fontSize: "11px",
                color: "#64748b",
              }}
            >
              Statistics Hub
            </div>
          </div>
        </Link>

        {/* RIGHT SIDE */}
        <div style={{ display: "flex", gap: "10px" }}>
          <Link
            to="/"
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              color: "#1e3a8a",
              fontWeight: "600",
              textDecoration: "none",
              background: "#e0e7ff",
            }}
          >
            Stats
          </Link>

          <Link
            to="/leaderboards"
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              color: "#1e3a8a",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Baltop
          </Link>
        </div>
      </div>
    </div>
  );
}