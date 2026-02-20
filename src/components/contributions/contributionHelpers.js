// ── Constants ─────────────────────────────────────────────────────────────────
export const LEVEL_COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
export const MONTHS       = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const MONTHS_FULL  = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const DAYS         = ["","Mon","","Wed","","Fri",""];

// ── deriveMonthlyActivity ─────────────────────────────────────────────────────
// Groups a flat contribution array by month for the activity timeline.
// Returns months sorted descending (most recent first).
export function deriveMonthlyActivity(contributions, year) {
  const months = {};
  contributions.flat().forEach((day) => {
    if (!day.date || day.count === 0) return;
    const d = new Date(day.date + "T00:00:00");
    if (d.getFullYear() !== year) return;
    const m = d.getMonth();
    if (!months[m]) months[m] = { count: 0, firstDate: day.date, lastDate: day.date };
    months[m].count += day.count;
    if (day.date < months[m].firstDate) months[m].firstDate = day.date;
    if (day.date > months[m].lastDate)  months[m].lastDate  = day.date;
  });
  return Object.entries(months)
    .map(([m, v]) => ({ month: Number(m), ...v }))
    .sort((a, b) => b.month - a.month);
}

// ── formatDateRange ───────────────────────────────────────────────────────────
// Formats two ISO date strings into a readable range e.g. "Feb 4 – Feb 18".
export function formatDateRange(from, to) {
  const fmt = (s) => {
    const d = new Date(s + "T00:00:00");
    return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  };
  return `${fmt(from)} – ${fmt(to)}`;
}

// ── buildHeatmapOption ────────────────────────────────────────────────────────
export function buildHeatmapOption(contributions) {
  if (!contributions || contributions.length === 0) return null;

  const data = [];
  contributions.forEach((week, wi) => {
    week.forEach((day, di) => { data.push([wi, di, day.count, day.level, day.date]); });
  });

  const monthLabels = [];
  let lastMonth = -1;
  contributions.forEach((week, weekIndex) => {
    const firstDay = week.find(d => d);
    if (!firstDay) return;
    const month = new Date(firstDay.date).getMonth();
    if (month !== lastMonth) {
      monthLabels.push({ value: weekIndex, label: MONTHS[month] });
      lastMonth = month;
    }
  });

  return {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      formatter: (p) => {
        const [,,count,,date] = p.value;
        if (!date) return "";
        const d = new Date(date + "T00:00:00");
        const f = d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
        return `<div style="font-size:12px;padding:4px 8px;line-height:1.7">${count} contribution${count !== 1 ? "s" : ""}<br/><span style="color:#7d8590">${f}</span></div>`;
      },
      backgroundColor: "#1c2128", borderColor: "#30363d", borderWidth: 1,
      textStyle: { color: "#e6edf3" }, confine: true, enterable: false,
    },
    grid: { top: 24, bottom: 8, left: 30, right: 4 },
    xAxis: {
      type: "category",
      data: Array.from({ length: contributions.length }, (_, i) => i),
      position: "top", axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false },
      axisLabel: {
        interval: (index) => monthLabels.some(m => m.value === index),
        formatter: (value) => { const f = monthLabels.find(m => m.value === Number(value)); return f ? f.label : ""; },
        color: "#7d8590", fontSize: 11, margin: 6,
      },
    },
    yAxis: {
      type: "category", data: DAYS,
      axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false },
      axisLabel: { color: "#7d8590", fontSize: 11, interval: 0, margin: 6 },
    },
    visualMap: {
      show: false, type: "piecewise",
      pieces: [
        { value: 0,  color: LEVEL_COLORS[0] },
        { gte: 1,  lte: 3,  color: LEVEL_COLORS[1] },
        { gte: 4,  lte: 7,  color: LEVEL_COLORS[2] },
        { gte: 8,  lte: 11, color: LEVEL_COLORS[3] },
        { gte: 12, color: LEVEL_COLORS[4] },
      ],
      dimension: 2,
    },
    series: [{
      type: "heatmap", data,
      itemStyle: { borderRadius: 2, borderColor: "#0d1117", borderWidth: 2 },
      emphasis: { itemStyle: { borderColor: "#8b949e", borderWidth: 2 } },
    }],
  };
}