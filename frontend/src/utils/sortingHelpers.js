export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/sort";

export function createRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 91) + 10);
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatElapsedTime(ms) {
  const safeMs = Math.max(0, Math.floor(ms));
  if (safeMs < 1000) return `${safeMs}ms`;
  return `${(safeMs / 1000).toFixed(2)}s`;
}

function formatIndices(indices = []) {
  return indices.map((index) => index + 1).join(" and ");
}

export function describeStep(step, stepNumber, totalSteps) {
  const prefix = `Step ${stepNumber} of ${totalSteps}`;

  function valueAt(index) {
    if (!Array.isArray(step.array) || typeof index !== "number") return null;
    return step.array[index];
  }

  switch (step.type) {
    case "compare": {
      const first = step.indices?.[0];
      const second = step.indices?.[1];
      return `${prefix}: Comparing positions ${formatIndices(step.indices)} (${valueAt(first)} and ${valueAt(second)}).`;
    }
    case "swap":
      return `${prefix}: Swapping positions ${formatIndices(step.indices)}. The array order has changed.`;
    case "overwrite":
      return `${prefix}: Writing ${step.value ?? valueAt(step.index)} into position ${step.index + 1}.`;
    case "pivot":
      return `${prefix}: Choosing position ${step.index + 1} as the pivot with value ${valueAt(step.index)}.`;
    case "minimum":
      return `${prefix}: New minimum candidate found at position ${step.index + 1} with value ${valueAt(step.index)}.`;
    case "current":
      return `${prefix}: Focusing on position ${step.index + 1} with value ${valueAt(step.index)}.`;
    case "sorted":
      return `${prefix}: Position ${step.index + 1} is confirmed in sorted order.`;
    default:
      return `${prefix}: Applying ${step.type || "an animation"} step.`;
  }
}

export function getStatusLabel(statusTone, isSorting) {
  if (statusTone === "complete") return "Complete";
  if (statusTone === "error") return "Needs Backend";
  if (!isSorting) return "Ready";
  return "Sorting";
}
