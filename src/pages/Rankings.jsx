import { useEffect, useState } from "react";

function formatMoney(num) {
  if (num >= 1e12) return (num / 1e12).toFixed(1) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(1) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
  return num;
}

export default function Rankings() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/leaderboard")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="page">

      <h2 className="leaderTitle">💰 Top Money Holders</h2>

      <div className="leaderList">

        {data.slice(0, 50).map((p, i) => (
          <div key={i} className="leaderItem">

            {/* rank */}
            <div className="rankCircle">
              {i === 0 ? "👑" : i + 1}
            </div>

            {/* avatar */}
            <img
              src={`https://mc-heads.net/avatar/${p.username}`}
              className="leaderAvatar"
            />

            {/* name */}
            <div className="leaderInfo">
              <span>{p.username}</span>
              <small>Money</small>
            </div>

            {/* money */}
            <div className="leaderValue">
              ${formatMoney(Number(p.value))}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}