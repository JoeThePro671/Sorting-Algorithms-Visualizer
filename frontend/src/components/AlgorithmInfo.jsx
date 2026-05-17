import algorithmData from "../data/algorithmData";

function AlgorithmInfo({ algorithm }) {
  const info = algorithmData[algorithm];

  return (
    <section className="panel info-panel">
      <div className="panel-heading">
        <div className="heading-mark" />
        <div>
          <h2>{info.name}</h2>
          <p>Algorithm profile</p>
        </div>
      </div>

      <p className="description">{info.description}</p>

      <div className="complexity-grid">
        <div>
          <span>Best</span>
          <strong>{info.best}</strong>
        </div>
        <div>
          <span>Average</span>
          <strong>{info.average}</strong>
        </div>
        <div>
          <span>Worst</span>
          <strong>{info.worst}</strong>
        </div>
        <div>
          <span>Space</span>
          <strong>{info.space}</strong>
        </div>
      </div>
    </section>
  );
}

export default AlgorithmInfo;
