import {
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from "lucide-react";
import algorithmData from "../data/algorithmData";

function Controls({ controls }) {
  const {
    algorithm,
    setAlgorithm,
    speed,
    setSpeed,
    arraySize,
    setArraySize,
    generateArray,
    startSorting,
    reset,
    isSorting,
    isComparisonMode,
    setIsComparisonMode,
    secondaryAlgorithm,
    setSecondaryAlgorithm,
  } = controls;

  return (
    <section className="panel controls-panel">
      <div className="panel-heading">
        <SlidersHorizontal size={20} />
        <div>
          <h2>Controls</h2>
          <p>Configure and run the visualization.</p>
        </div>
      </div>

      <label className="field">
        <span>Algorithm</span>
        <select
          aria-label="Choose sorting algorithm"
          value={algorithm}
          onChange={(event) => setAlgorithm(event.target.value)}
          disabled={isSorting}
        >
          {Object.entries(algorithmData).map(([key, data]) => (
            <option key={key} value={key}>
              {data.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Compare With</span>
        <select
          aria-label="Choose comparison algorithm"
          value={secondaryAlgorithm}
          onChange={(event) => setSecondaryAlgorithm(event.target.value)}
          disabled={isSorting || !isComparisonMode}
        >
          {Object.entries(algorithmData).map(([key, data]) => (
            <option key={key} value={key}>
              {data.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Array Size: {arraySize}</span>
        <input
          aria-label="Array size"
          type="range"
          min="8"
          max="90"
          value={arraySize}
          onChange={(event) => setArraySize(Number(event.target.value))}
          disabled={isSorting}
        />
      </label>

      <label className="field">
        <span>Speed: {speed}</span>
        <input
          aria-label="Animation speed"
          type="range"
          min="1"
          max="100"
          value={speed}
          onChange={(event) => setSpeed(Number(event.target.value))}
          disabled={isSorting}
        />
      </label>

      <label className="mode-toggle">
        <input
          type="checkbox"
          checked={isComparisonMode}
          onChange={(event) => setIsComparisonMode(event.target.checked)}
          disabled={isSorting}
        />
        <span>
          <strong>Comparison Mode</strong>
          <small>Run two algorithms on the same array.</small>
        </span>
      </label>

      <div className="control-actions">
        <button type="button" onClick={generateArray} disabled={isSorting}>
          <Shuffle size={18} />
          Generate Array
        </button>
        <button
          type="button"
          className="primary"
          onClick={startSorting}
          disabled={isSorting}
        >
          <Play size={18} />
          {isSorting ? "Sorting..." : "Start Sorting"}
        </button>
        <button type="button" onClick={reset} disabled={isSorting}>
          <RotateCcw size={18} />
          Reset
        </button>
      </div>
    </section>
  );
}

export default Controls;
