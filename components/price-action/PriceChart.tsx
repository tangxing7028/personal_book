"use client";

import { useState } from "react";
import data from "./daily.json";
import css from "./chart.module.css";

// Seed once for the full series so zooming does not reset the average.
let average = Number(data[0][4]);
const bars = data.map(([date, o, h, l, c]) => {
  average += (Number(c) - average) * 2 / 21;
  return {
    ema: average,
    date: String(date), open: +o, high: +h, low: +l, close: +c,
  };
});

export function PriceChart({ spec }: { spec: string }) {
  const [start, end, focus, level] = spec.split(" ");
  const [ema, setEma] = useState(false);
  const [full, setFull] = useState(false);
  const [day, setDay] = useState(focus);
  const rows = full ? bars : bars.filter(b => b.date >= start && b.date <= end);
  const index = rows.findIndex(b => b.date === day);
  const bar = rows[index];
  const prices = rows.flatMap(b => [b.low, b.high]);
  if (ema) prices.push(...rows.map(b => b.ema));
  if (level) prices.push(Number(level));
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const step = [0.5,1,2,3,4,5,8,10,15,20].find(v => 5*v >= high-low) ?? 25;
  const floor = Math.floor(low/step)*step;
  const top = Math.ceil(high/step)*step;
  const dx = 650 / rows.length;
  const x = (i: number) => 20 + (i+0.5)*dx;
  const y = (price: number) => 24 + 272*(top-price)/(top-floor);
  const width = Math.min(38,dx*0.56);
  const body = Math.abs(bar.close-bar.open);
  const height = bar.high-bar.low;
  const upper = bar.high - Math.max(bar.open, bar.close);
  const lower = Math.min(bar.open, bar.close) - bar.low;
  const percent = (part: number) => height > 0 ? (100 * part / height).toFixed(1) + "%" : "—";
  const move = (delta: number) => setDay(rows[index+delta].date);
  const labelCount = Math.min(6,rows.length);
  return <figure className={css.chart}>
    <div className={css.row}>
      <strong>泸州老窖　000568</strong>
      <span>2024 年日线</span>
      <button aria-pressed={full} onClick={() => {setFull(!full);setDay(focus)}}>
        {full ? "返回案例" : "查看全景"}
      </button>
    </div>
    <div className={css.ratios} aria-live="polite">
      <b>{day}</b>
      <span>上影线 {percent(upper)}</span>
      <span>实体 {percent(body)}</span>
      <span>下影线 {percent(lower)}</span>
    </div>
    <svg viewBox="0 0 690 344" role="img" aria-label={start+" 至 "+end+" 日线，选中 "+day}
      onPointerDown={e => {
        const box = e.currentTarget.getBoundingClientRect();
        const i = Math.floor(((e.clientX-box.left)*690/box.width-20)/dx);
        if(rows[i]) setDay(rows[i].date);
      }}>
      {Array.from({length:Math.round((top-floor)/step)+1},(_,i) => {
        const v = floor+i*step;
        return <line key={v} x1="20" x2="670" y1={y(v)} y2={y(v)} stroke="var(--line)"/>
      })}
      {full && <rect x={x(rows.findIndex(b=>b.date===start))-dx/2} y="12"
        width={dx*rows.filter(b=>b.date>=start && b.date<=end).length} height="294" fill="var(--accent)" opacity=".11"/>}
      <rect x={x(index)-dx/2} y="12" width={dx} height="294" fill="var(--yellow)" opacity=".19"/>
      {rows.map((b,i)=>{
        const up = b.close>b.open;
        const color = up ? "var(--up)" : "var(--down)";
        return <g key={b.date} stroke={color} strokeWidth={full?1.4:2}>
          <line x1={x(i)} x2={x(i)} y1={y(b.high)} y2={y(b.low)}/>
          <rect x={x(i)-width/2} y={y(Math.max(b.open,b.close))} width={width}
            height={Math.max(0.7,Math.abs(y(b.open)-y(b.close)))} fill={up?"var(--surface)":color}/>
        </g>
      })}
      {ema && <polyline points={rows.map((b,i) => x(i)+","+y(b.ema)).join(" ")}
        stroke="var(--yellow)" strokeWidth="2.6" fill="none" />}
      {level && <line x1="20" x2="670" y1={y(+level)} y2={y(+level)} stroke="var(--ink)" strokeDasharray="6 5" strokeWidth="1.6"/>}
      {Array.from({length:labelCount},(_,j)=>{
        const i = Math.round(j*(rows.length-1)/(labelCount-1));
        return <text key={i} x={Math.max(33,Math.min(657,x(i)))} y={332} textAnchor="middle">{rows[i].date}</text>
      })}
    </svg>
    <div className={css.row}>
      <button aria-pressed={ema} onClick={()=>setEma(!ema)}>{ema ? "隐藏 EMA 20" : "显示 EMA 20"}</button>
      <button disabled={!index} onClick={()=>move(-1)}>上一根</button>
      <button disabled={index===rows.length-1} onClick={()=>move(1)}>下一根</button>
    </div>
  </figure>
}
