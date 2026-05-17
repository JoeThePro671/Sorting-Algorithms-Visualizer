import { Activity, ArrowLeftRight, BarChart3, Cpu, Gauge, Timer } from "lucide-react";
import algorithmData from "../data/algorithmData";

function StatsPanel({
  comparisons,
  swaps,
  arraySize,
  algorithm,
  currentStep,
  totalSteps,
  elapsedTime,
}) {
  const stats = [
    { label: "Comparisons", value: comparisons, icon: Activity },
    { label: "Swaps", value: swaps, icon: ArrowLeftRight },
    { label: "Timer", value: elapsedTime || "0ms", icon: Timer },
    { label: "Array Size", value: arraySize, icon: BarChart3 },
    {
      label: "Progress",
      value: totalSteps > 0 ? `${currentStep}/${totalSteps}` : "Ready",
      icon: Gauge,
    },
    { label: "Algorithm", value: algorithmData[algorithm].name, icon: Cpu },
  ];

  return (
    <section className="stats-grid">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <article className="stat-card" key={item.label}>
            <div className="stat-icon">
              <Icon size={19} />
            </div>
            <div className="stat-body">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatsPanel;
