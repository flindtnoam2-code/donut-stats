import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Chart from "../components/Chart.jsx";

export default function Player() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("money");

  useEffect(() => {
    fetch(`http://localhost:3001/api/player/${username}`)
      .then(r=>r.json())
      .then(r=>{
        if(!r.result) return;
        setData(r.result);
      });
  },[username]);

  if(!data) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="p-10 max-w-6xl mx-auto">

      {/* TOP */}
      <div className="glass p-8 flex justify-between mb-8">

        <div className="flex gap-5 items-center">
          <img src={`https://mc-heads.net/avatar/${username}`} className="w-20"/>
          <div>
            <h1 className="text-3xl font-bold">{username}</h1>
            <p className="text-gray-400">Member • Offline</p>
          </div>
        </div>

        <img src={`https://mc-heads.net/body/${username}`} className="h-40"/>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-5 mb-8">

        <Stat title="Money" value={data.money}/>
        <Stat title="Shards" value={data.shards}/>
        <Stat title="Kills" value={data.kills}/>

        <Stat title="Deaths" value={data.deaths}/>
        <Stat title="Blocks Placed" value={data.placed_blocks}/>
        <Stat title="Blocks Broken" value={data.broken_blocks}/>

        <Stat title="Mobs" value={data.mobs_killed}/>
        <Stat title="Spent" value={data.money_spent_on_shop}/>
        <Stat title="Made" value={data.money_made_from_sell}/>

      </div>

      {/* TABS */}
      <div className="flex gap-3 mb-5">
        {["money","kills","deaths"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} className="nav-item">
            {t}
          </button>
        ))}
      </div>

      {/* GRAPH */}
      <div className="glass p-6">
        <Chart value={data.money}/>
      </div>

    </div>
  );
}

function Stat({title,value}) {
  return (
    <div className="glass stat">
      <p className="text-gray-400">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}