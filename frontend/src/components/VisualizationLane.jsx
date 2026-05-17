import Bars from "./Bars";
import StatsPanel from "./StatsPanel";
import StepExplanation from "./StepExplanation";

function VisualizationLane({ lane, title, algorithmLabel }) {
  const content = (
    <>
      <StatsPanel {...lane.stats} />
      <Bars {...lane.bars} />
      <StepExplanation {...lane.explanation} />
    </>
  );

  if (!title) {
    return content;
  }

  return (
    <div className="comparison-lane">
      <div className="comparison-title">
        <span>{title}</span>
        <strong>{algorithmLabel}</strong>
      </div>
      {content}
    </div>
  );
}

export default VisualizationLane;
