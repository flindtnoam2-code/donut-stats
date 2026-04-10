import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function Chart({ value }) {

  const data = [
    { t:"Start", v:value*0.2 },
    { t:"Day1", v:value*0.4 },
    { t:"Day2", v:value*0.6 },
    { t:"Now", v:value }
  ];

  return (
    <div style={{height:300}}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="t"/>
          <YAxis/>
          <Tooltip/>
          <Line dataKey="v" strokeWidth={3}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}