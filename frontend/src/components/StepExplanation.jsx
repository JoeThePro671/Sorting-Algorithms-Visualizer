function StepExplanation({ currentStep, totalSteps, explanation, hasSteps }) {
  return (
    <section className="step-panel" aria-live="polite">
      <div className="step-panel-header">
        <div>
          <h2>Step Explanation</h2>
          <p>{hasSteps ? "Live Playback" : "Waiting for backend steps"}</p>
        </div>
        <span>
          {totalSteps > 0 ? `${currentStep}/${totalSteps}` : "0/0"}
        </span>
      </div>
      <p className="step-copy">{explanation}</p>
    </section>
  );
}

export default StepExplanation;
