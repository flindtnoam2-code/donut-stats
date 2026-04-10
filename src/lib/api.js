import axios from "axios";

const API = "http://localhost:3001/api";

export async function fetchPlayer(username) {
  const res = await axios.get(`${API}/player/${username}`);
  const raw = res.data;

  const data = raw.result;
  if (!data) throw new Error("No player data");

  const money = Number(data.money || 0);
  const kills = Number(data.kills || 0);
  const deaths = Number(data.deaths || 0);

  // 🔥 FIX: milliseconds → seconds
  const ms = Number(data.playtime || 0);
  const seconds = Math.floor(ms / 1000);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  const formattedPlaytime = `${hours}h ${minutes}m`;

  return {
    username,
    money,
    kills,
    deaths,
    playtime: formattedPlaytime,

    history: [
      { date: "Apr 1", money: money * 0.4, kills: kills * 0.4 },
      { date: "Apr 3", money: money * 0.6, kills: kills * 0.6 },
      { date: "Apr 5", money: money * 0.8, kills: kills * 0.8 },
      { date: "Apr 7", money: money, kills: kills },
    ],
  };
}