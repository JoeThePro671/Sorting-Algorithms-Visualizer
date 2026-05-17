const legendItems = [
  { label: "Normal", className: "normal" },
  { label: "Compare", className: "compare" },
  { label: "Swap", className: "swap" },
  { label: "Overwrite", className: "overwrite" },
  { label: "Pivot", className: "pivot" },
  { label: "Minimum", className: "minimum" },
  { label: "Current", className: "current" },
  { label: "Sorted", className: "sorted" },
];

function Legend() {
  return (
    <section className="legend-panel">
      {legendItems.map((item) => (
        <div className="legend-item" key={item.label}>
          <span className={`legend-swatch ${item.className}`} />
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}

export default Legend;
