import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowLeft, DollarSign, Clock, Swords, Skull,
  LayoutGrid, Pickaxe, Bug, TrendingDown, TrendingUp
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

function formatNumber(num) {
  if (!num) return "0";
  num = Number(num);

  if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";

  return num.toString();
}

function formatPlaytime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h ${minutes}m`;
}

export default function PlayerProfile() {
  const { username } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/player/${username}`)
      .then(res => res.json())
      .then(res => setData(res.result))
      .catch(() => setData(null));
  }, [username]);

  if (!data) return <div className="p-10 text-center">Loading...</div>;

  // fake history FOR NOW (until we hook real one)
  const history = [
    { date: "Apr 3", value: Number(data.money) * 0.7 },
    { date: "Apr 5", value: Number(data.money) * 0.8 },
    { date: "Apr 7", value: Number(data.money) * 0.9 },
    { date: "Apr 9", value: Number(data.money) },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">

        {/* BACK */}
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Player Stats
        </Link>

        {/* HEADER CARD */}
        <div className="glass-card p-6 mb-6 flex justify-between items-center">
          <div className="flex items-center gap-4">

            <img
              src={`https://mc-heads.net/avatar/${username}/80`}
              className="rounded-xl"
            />

            <div>
              <h1 className="text-4xl font-bold text-foreground">
                {username}
              </h1>

              <p className="text-sm text-muted-foreground mt-2">
                Playtime: {formatPlaytime(data.playtime)}
              </p>
            </div>
          </div>

          <img
            src={`https://mc-heads.net/body/${username}/right`}
            className="h-32 hidden md:block"
          />
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Stat label="Money" value={`$${formatNumber(data.money)}`} icon={DollarSign} />
          <Stat label="Shards" value={data.shards} />
          <Stat label="Playtime" value={formatPlaytime(data.playtime)} icon={Clock} />
          <Stat label="Kills" value={data.kills} icon={Swords} />
          <Stat label="Deaths" value={data.deaths} icon={Skull} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <Stat label="Blocks Placed" value={data.placed_blocks} icon={LayoutGrid} />
          <Stat label="Blocks Broken" value={data.broken_blocks} icon={Pickaxe} />
          <Stat label="Mobs Killed" value={data.mobs_killed} icon={Bug} />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Stat label="Money Spent" value={`$${formatNumber(data.money_spent_on_shop)}`} icon={TrendingDown} />
          <Stat label="Money Made" value={`$${formatNumber(data.money_made_from_sell)}`} icon={TrendingUp} />
        </div>

        {/* GRAPH */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold mb-4">Balance History</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <XAxis dataKey="date" />
                <YAxis tickFormatter={(v) => `$${formatNumber(v)}`} />
                <Tooltip formatter={(v) => `$${formatNumber(v)}`} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>{label}</span>
        {Icon && <Icon className="h-4 w-4" />}
      </div>
      <p className="text-lg font-bold text-foreground">{value}</p>
    </div>
  );
}