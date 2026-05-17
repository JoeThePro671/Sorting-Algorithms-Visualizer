import AlgorithmInfo from "./components/AlgorithmInfo";
import Controls from "./components/Controls";
import Legend from "./components/Legend";
import VisualizationLane from "./components/VisualizationLane";
import { useSortingVisualizer } from "./hooks/useSortingVisualizer";

function App() {
  const visualizer = useSortingVisualizer();

  return (
    <main className="app-shell">
      <header className="hero-header">
        <div>
          <p className="eyebrow">Algorithms Visualizer</p>
          <h1>Sorting Algorithm Visualizer</h1>
          <p className="subtitle">
            Watch each comparison, swap, overwrite, pivot, and finalized value as
            the backend returns detailed sorting steps.
          </p>
        </div>

        <div className={`status-pill ${visualizer.statusTone}`}>
          {visualizer.statusLabel}
        </div>
      </header>

      <section className="workspace-grid">
        <Controls controls={visualizer.controls} />

        <div className="center-column">
          {visualizer.isComparisonMode ? (
            <section className="comparison-grid">
              <VisualizationLane
                lane={visualizer.primaryLane}
                title="Primary"
                algorithmLabel={visualizer.algorithm}
              />

              <VisualizationLane
                lane={visualizer.comparisonLane}
                title="Comparison"
                algorithmLabel={visualizer.secondaryAlgorithm}
              />
            </section>
          ) : (
            <VisualizationLane lane={visualizer.primaryLane} />
          )}

          <div
            className={`status-text ${visualizer.statusTone}`}
            role="status"
            aria-live="polite"
          >
            <span>{visualizer.statusMessage}</span>

            {visualizer.displayedTotal > 0 && (
              <strong>
                Step {visualizer.displayedStep} / {visualizer.displayedTotal}
              </strong>
            )}
          </div>
        </div>

        <aside className="side-column">
          <AlgorithmInfo algorithm={visualizer.algorithm} />
          <Legend />
        </aside>
      </section>
    </main>
  );
}

export default App;
