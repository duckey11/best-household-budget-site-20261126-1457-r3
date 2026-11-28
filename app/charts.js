// Hearth & Ledger: hand-drawn SVG charts. No chart library, no network.
// Every chart is plain SVG built from the numbers passed in.

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Vertical bars: one bar per entry, value labels on top.
export function barChart(entries, opts = {}) {
  const width = opts.width || 760;
  const height = opts.height || 260;
  const max = Math.max(...entries.map((e) => e.value), 1);
  const padBottom = 44;
  const padTop = 26;
  const plotH = height - padTop - padBottom;
  const slot = width / entries.length;
  const barW = Math.min(46, slot * 0.62);
  let bars = '';
  entries.forEach((entry, i) => {
    const h = Math.max(2, (entry.value / max) * plotH);
    const x = slot * i + (slot - barW) / 2;
    const y = padTop + (plotH - h);
    bars += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW
      + '" height="' + h.toFixed(1) + '" rx="4" fill="' + (entry.color || '#2f7d4f') + '">'
      + '<title>' + esc(entry.label) + ': $' + entry.value.toLocaleString('en-US') + '</title></rect>';
    bars += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1)
      + '" text-anchor="middle" font-size="11" fill="#2b2620">$' + entry.value.toLocaleString('en-US') + '</text>';
    bars += '<text x="' + (slot * i + slot / 2).toFixed(1) + '" y="' + (height - 26).toFixed(1)
      + '" text-anchor="middle" font-size="11" fill="#6b6257">' + esc(entry.short || entry.label) + '</text>';
    if (entry.sub) {
      bars += '<text x="' + (slot * i + slot / 2).toFixed(1) + '" y="' + (height - 10).toFixed(1)
        + '" text-anchor="middle" font-size="10" fill="#8a8073">' + esc(entry.sub) + '</text>';
    }
  });
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" '
    + 'aria-label="Bar chart of ' + esc(opts.title || 'values') + '">' + bars + '</svg>';
}

// Horizontal bars: long category names fit better this way.
export function hbarChart(entries, opts = {}) {
  const width = opts.width || 760;
  const rowH = 34;
  const height = entries.length * rowH + 16;
  const max = Math.max(...entries.map((e) => e.value), 1);
  const labelW = 110;
  const valueW = 64;
  const plotW = width - labelW - valueW;
  let rows = '';
  entries.forEach((entry, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(3, (entry.value / max) * plotW);
    rows += '<text x="0" y="' + (y + 15) + '" font-size="12" fill="#2b2620">' + esc(entry.label) + '</text>';
    rows += '<rect x="' + labelW + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="4" fill="'
      + (entry.color || '#2f7d4f') + '"><title>' + esc(entry.label) + ': $'
      + entry.value.toLocaleString('en-US') + '</title></rect>';
    rows += '<text x="' + (labelW + w + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="#2b2620">$'
      + entry.value.toLocaleString('en-US') + '</text>';
  });
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" '
    + 'aria-label="Horizontal bar chart of ' + esc(opts.title || 'values') + '">' + rows + '</svg>';
}

// Grouped bars: two bars per label (October vs November).
export function groupedBarChart(entries, opts = {}) {
  const width = opts.width || 760;
  const height = opts.height || 300;
  const max = Math.max(...entries.flatMap((e) => [e.a, e.b]), 1);
  const padBottom = 44;
  const padTop = 30;
  const plotH = height - padTop - padBottom;
  const slot = width / entries.length;
  const barW = Math.min(30, slot * 0.26);
  let bars = '';
  entries.forEach((entry, i) => {
    const cx = slot * i + slot / 2;
    [['a', '#b9a98f', 'Oct'], ['b', '#2f7d4f', 'Nov']].forEach(([key, color], j) => {
      const value = entry[key];
      const h = Math.max(2, (value / max) * plotH);
      const x = cx + (j === 0 ? -barW - 3 : 3);
      const y = padTop + (plotH - h);
      bars += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW
        + '" height="' + h.toFixed(1) + '" rx="3" fill="' + color + '"><title>'
        + esc(entry.label) + ' ' + (j === 0 ? 'October' : 'November') + ': $'
        + value.toLocaleString('en-US') + '</title></rect>';
    });
    bars += '<text x="' + cx.toFixed(1) + '" y="' + (height - 26).toFixed(1)
      + '" text-anchor="middle" font-size="11" fill="#6b6257">' + esc(entry.short || entry.label) + '</text>';
  });
  const legendA = opts.legendA || 'October';
  const legendB = opts.legendB || 'November';
  bars += '<text x="10" y="18" font-size="12" fill="#6b6257"><tspan fill="#b9a98f">■</tspan> ' + esc(legendA)
    + '   <tspan fill="#2f7d4f">■</tspan> ' + esc(legendB) + '</text>';
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" '
    + 'aria-label="Grouped bar chart, October versus November">' + bars + '</svg>';
}
