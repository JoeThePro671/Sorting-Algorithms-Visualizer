function Bars({
  array,
  activeIndices,
  swapIndices,
  overwriteIndex,
  pivotIndex,
  minimumIndex,
  currentIndex,
  sortedIndices,
}) {
  const maxValue = Math.max(...array, 1);
  const showValues = array.length <= 28;

  const getClassName = (index) => {
    const classes = ["bar"];

    if (activeIndices.includes(index)) classes.push("active");
    if (swapIndices.includes(index)) classes.push("swapping");
    if (overwriteIndex === index) classes.push("overwrite");
    if (pivotIndex === index) classes.push("pivot");
    if (minimumIndex === index) classes.push("minimum");
    if (currentIndex === index) classes.push("current");
    if (sortedIndices.has(index)) classes.push("sorted");

    return classes.join(" ");
  };

  return (
    <section className="visualizer-panel">
      <div className="bars-stage" aria-label="Sorting visualization">
        {array.map((value, index) => (
          <div
            aria-hidden="true"
            className={getClassName(index)}
            key={`${index}-${array.length}`}
            style={{
              height: `${Math.max((value / maxValue) * 100, 4)}%`,
              width: `${Math.max(100 / array.length - 0.5, 0.55)}%`,
            }}
            title={`Index ${index}: ${value}`}
          >
            {showValues && <span>{value}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Bars;
