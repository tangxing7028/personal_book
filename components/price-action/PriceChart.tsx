"use client";

import { useState } from "react";
import data from "./daily.json";
import css from "./chart.module.css";

const bars = data.map(([date, o, h, l, c]) => ({
  date: String(date), open: +o, high: +h, low: +l, close: +c,
}));

export function PriceChart({ spec }: { spec: string }) {
  const [start, end, focus, level] = spec.split(" ");
  const [full, setFull] = useState(false);
  const [day, setDay] = useState(focus);
  const rows = full ? bars : bars.filter(b => b.date >= start && b.date <= end);
  const index = rows.findIndex(b => b.date === day);
  const bar = rows[index];
  const prices = rows.flatMap(b => [b.low, b.high]);
  if (level) prices.push(Number(level));
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const step = [0.5,1,2,3,4,5,8,10,15,20].find(v => 5*v >= high-low) ?? 25;
  const floor = Math.floor(low/step)*step;
  const top = Math.ceil(high/step)*step;
  const dx = 616 / rows.length;
  const x = (i: number) => 56 + (i+0.5)*dx;
  const y = (price: number) => 24 + 272*(top-price)/(top-floor);
  const width = Math.min(38,dx*0.56);
  const body = Math.abs(bar.close-bar.open);
  const height = bar.high-bar.low;
  const move = (delta: number) => setDay(rows[index+delta].date);
  const labelCount = Math.min(6,rows.length);
  return <figure className={css.chart}>
    <div className={css.row}>
      <strong>泸州老窖　000568</strong>
      <span>2024 日线（元）</span>
      <button aria-pressed={full} onClick={() => {setFull(!full);setDay(focus)}}>
        {full ? "返回案例" : "查看全景"}
      </button>
    </div>
    <div className={css.prices} aria-live="polite">
      <b>{day}</b>
      {["开","高","低","收"].map((name,i) => <span key={name}>{name} {[bar.open,bar.high,bar.low,bar.close][i].toFixed(2)}</span>)}
    </div>
    <svg viewBox="0 0 690 344" role="img" aria-label={start+" 至 "+end+" 日线，选中 "+day}
      onPointerDown={e => {
        const box = e.currentTarget.getBoundingClientRect();
        const i = Math.floor(((e.clientX-box.left)*690/box.width-56)/dx);
        if(rows[i]) setDay(rows[i].date);
      }}>
      {Array.from({length:Math.round((top-floor)/step)+1},(_,i) => {
        const v = floor+i*step;
        return <g key={v}><line x1="56" x2="672" y1={y(v)} y2={y(v)} stroke="var(--line)"/>
          <text x="46" y={y(v)+6} textAnchor="end">{v}</text></g>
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
      {level && <line x1="56" x2="672" y1={y(+level)} y2={y(+level)} stroke="var(--ink)" strokeDasharray="6 5" strokeWidth="1.6"/>}
      {Array.from({length:labelCount},(_,j)=>{
        const i = Math.round(j*(rows.length-1)/(labelCount-1));
        return <text key={i} x={Math.min(658,x(i))} y={332} textAnchor="middle">{rows[i].date}</text>
      })}
    </svg>
    <div className={css.row}>
      <button disabled={!index} onClick={()=>move(-1)}>上一根</button>
      <span>实体占比 {height ? Math.round(100*body/height)+"%" : "—"}</span>
      <button disabled={index===rows.length-1} onClick={()=>move(1)}>下一根</button>
      {level && <span>虚线 {level} 元</span>}
    </div>
  </figure>
}
