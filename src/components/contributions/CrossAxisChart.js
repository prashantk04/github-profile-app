import React from "react";

const CrossAxisChart = ({ commitPct, prPct, reviewPct, issuesPct }) => {
  const W = 340, H = 300;
  const cx = W * 0.52, cy = H * 0.5;
  const axisLen = 105;

  const top    = { x: cx, y: cy - axisLen };
  const bottom = { x: cx, y: cy + axisLen };
  const left   = { x: cx - axisLen, y: cy };
  const right  = { x: cx + axisLen, y: cy };

  const cPt = { x: cx - axisLen * (commitPct  / 100), y: cy };
  const pPt = { x: cx,                                 y: cy + axisLen * (prPct     / 100) };
  const rPt = { x: cx,                                 y: cy - axisLen * (reviewPct / 100) };
  const iPt = { x: cx + axisLen * (issuesPct  / 100), y: cy };

  const pts = [cPt, rPt, iPt, pPt].map(p => `${p.x},${p.y}`).join(" ");

  const lbl = { fill: "#7d8590", fontSize: 11, fontFamily: "Mona Sans, sans-serif" };
  const pct = { fill: "#c9d1d9", fontSize: 11, fontFamily: "Mona Sans, sans-serif", fontWeight: "600" };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxHeight: 300, display: "block" }} aria-hidden="true">
      <line x1={left.x}  y1={cy}    x2={right.x} y2={cy}        stroke="#3fb950" strokeWidth="1.5" />
      <line x1={cx}      y1={top.y} x2={cx}       y2={bottom.y} stroke="#3fb950" strokeWidth="1.5" />

      <polygon points={pts} fill="rgba(63,185,80,0.15)" stroke="#3fb950" strokeWidth="1.5" strokeLinejoin="round" />

      {commitPct  > 0 && <circle cx={cPt.x} cy={cPt.y} r="4" fill="#3fb950" />}
      {prPct      > 0 && <circle cx={pPt.x} cy={pPt.y} r="4" fill="#3fb950" />}
      {reviewPct  > 0 && <circle cx={rPt.x} cy={rPt.y} r="4" fill="#3fb950" />}
      {issuesPct  > 0 && <circle cx={iPt.x} cy={iPt.y} r="4" fill="#3fb950" />}
      <circle cx={cx} cy={cy} r="3" fill="#3fb950" />

      {reviewPct > 0 && <text x={cx} y={top.y - 18} textAnchor="middle" {...pct}>{reviewPct}%</text>}
      <text x={cx} y={top.y - (reviewPct > 0 ? 6 : 10)} textAnchor="middle" {...lbl}>Code review</text>

      <text x={right.x + 8} y={cy + 4} textAnchor="start" {...lbl}>Issues</text>

      {prPct > 0 && <text x={cx} y={bottom.y + 18} textAnchor="middle" {...pct}>{prPct}%</text>}
      <text x={cx} y={bottom.y + (prPct > 0 ? 32 : 18)} textAnchor="middle" {...lbl}>Pull requests</text>

      {commitPct > 0 && <text x={left.x - 8} y={cy - 7} textAnchor="end" {...pct}>{commitPct}%</text>}
      <text x={left.x - 8} y={cy + 9} textAnchor="end" {...lbl}>Commits</text>
    </svg>
  );
};

export default CrossAxisChart;