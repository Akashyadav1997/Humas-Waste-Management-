"use client";

import { useState } from "react";
import { Leaf, Sprout, Zap, Droplets, Recycle, Cloud, Download } from "lucide-react";

const periods = {
  Week: { waste: "1,250", efficiency: "94", gas: "96", energy: "182", fertilizer: "210", emissions: "0.42", bars: [32, 49, 39, 62, 52, 72, 88], labels: ["M", "T", "W", "T", "F", "S", "S"] },
  Month: { waste: "5,400", efficiency: "92", gas: "415", energy: "790", fertilizer: "905", emissions: "1.80", bars: [45, 61, 54, 70, 65, 85, 77], labels: ["01", "05", "10", "15", "20", "25", "30"] },
};

export function ImpactDashboard() {
  const [period, setPeriod] = useState<keyof typeof periods>("Week");
  const data = periods[period];
  const metrics = [
    { stage: "01", title: "Organic waste collected", value: data.waste, unit: "kg", Icon: Recycle },
    { stage: "02", title: "Segregation efficiency", value: data.efficiency, unit: "%", Icon: Leaf },
    { stage: "03", title: "Biogas produced", value: data.gas, unit: "m³", Icon: Droplets },
    { stage: "04", title: "Energy recovered", value: data.energy, unit: "kWh", Icon: Zap },
    { stage: "05", title: "Organic fertilizer", value: data.fertilizer, unit: "kg", Icon: Sprout },
    { stage: "01–06", title: "Estimated emissions avoided", value: data.emissions, unit: "t CO₂e", Icon: Cloud },
  ];
  function download() {
    const csv = ["ILLUSTRATIVE DEMO ONLY - NOT HWAEM OPERATIONAL DATA", `Period,${period}`, "Metric,Value,Unit", ...metrics.map(m => `${m.title},${m.value.replaceAll(",", "")},${m.unit}`)].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a"); a.href = url; a.download = `humus-illustrative-${period.toLowerCase()}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="cycle-dashboard">
    <div className="cycle-dashboard-top"><span><Leaf size={21} aria-hidden="true" /><strong>HUMUS.</strong> Impact overview</span><span className="cycle-demo-badge">Illustrative data</span></div>
    <div className="cycle-dashboard-heading"><div><p>THE BIGGER PICTURE</p><h3>A little care. A lasting impact.</h3></div><div className="cycle-period" aria-label="Reporting period">{(["Week", "Month"] as const).map(p => <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}>{p}</button>)}</div></div>
    <div className="cycle-dashboard-metrics" aria-live="polite" aria-atomic="true">{metrics.map(({ stage, title, value, unit, Icon }) => <div key={title}><Icon size={17} aria-hidden="true" /><b className="cycle-metric-stage">{stage}</b><span>{title}</span><strong>{value}<small>{unit}</small></strong></div>)}</div>
    <div className="cycle-charts"><div className="cycle-bar-panel"><div className="cycle-chart-heading"><strong>Collection rhythm</strong><span>Relative volume · demo</span></div><svg viewBox="0 0 360 150" role="img" aria-label={`Illustrative ${period.toLowerCase()} collection chart. Relative volumes: ${data.bars.join(", ")}.`}>
      {[30, 65, 100].map(y => <line key={y} x1="8" x2="350" y1={y} y2={y} stroke="currentColor" opacity=".12" />)}
      {data.bars.map((bar, i) => <g key={i}><rect x={20 + i * 48} y={123 - bar} width="22" height={bar} rx="3" fill={i === 6 ? "#d3e9a2" : "#6ba778"} /><text x={31 + i * 48} y="145" textAnchor="middle" fill="currentColor" fontSize="11">{data.labels[i]}</text></g>)}
    </svg></div><div className="cycle-ring-panel"><strong>Sorting quality</strong><div className="cycle-ring"><svg viewBox="0 0 120 120" role="img" aria-label={`Illustrative segregation efficiency: ${data.efficiency} percent`}><circle cx="60" cy="60" r="47" stroke="#355b43" strokeWidth="10" fill="none" /><circle cx="60" cy="60" r="47" stroke="#d3e9a2" strokeWidth="10" fill="none" pathLength="100" strokeDasharray={`${data.efficiency} 100`} transform="rotate(-90 60 60)" strokeLinecap="round" /></svg><span>{data.efficiency}<small>%</small></span></div><span>Separated correctly</span></div></div>
    <div className="cycle-dashboard-bottom"><span>Chapters 01–06 · sample values only. No operational claims.</span><button type="button" onClick={download}><Download size={15} aria-hidden="true" />Sample CSV</button></div>
  </div>;
}
