import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="hero">

      <div className="tag">Zypher Stats</div>

      <h1 className="title">
        Zy<span className="blue">pher</span> Stats
      </h1>

      <p className="subtitle">Player Statistics Platform</p>

      <p className="desc">
        Track player stats, explore leaderboards, and discover players.
      </p>

      <div className="btnRow">
        <button className="btn primary" onClick={() => nav("/search")}>
          🔍 Explore Player Stats
        </button>

        <button className="btn secondary">
          💬 Discord Community
        </button>

        <button className="btn secondary">
          🤖 Invite Bot
        </button>
      </div>

      <div className="stats">
        <div className="stat">
          <h2>1,247</h2>
          <p>Community Members</p>
        </div>

        <div className="stat">
          <h2>Online</h2>
          <p>Server Status</p>
        </div>

        <div className="stat">
          <h2>24/7</h2>
          <p>Server Uptime</p>
        </div>

        <div className="stat">
          <h2>1.21.4</h2>
          <p>Minecraft Version</p>
        </div>
      </div>

    </div>
  );
}