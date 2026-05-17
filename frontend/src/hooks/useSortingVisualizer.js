import { useEffect, useRef, useState } from "react";
import {
  API_URL,
  createRandomArray,
  describeStep,
  formatElapsedTime,
  getStatusLabel,
  sleep,
} from "../utils/sortingHelpers";

const DEFAULT_STEP_TEXT =
  "No step selected yet. Start sorting to see the backend step explanation.";
const DEFAULT_COMPARISON_TEXT =
  "Enable comparison mode to run a second algorithm on the same array.";

function emptyHighlights() {
  return {
    activeIndices: [],
    swapIndices: [],
    overwriteIndex: null,
    pivotIndex: null,
    minimumIndex: null,
    currentIndex: null,
  };
}

function makeLane(array, explanation) {
  return {
    array,
    steps: [],
    comparisons: 0,
    swaps: 0,
    currentStep: 0,
    totalSteps: 0,
    elapsedMs: 0,
    highlights: emptyHighlights(),
    sortedIndices: new Set(),
    explanation,
  };
}

function addSortedIndex(oldSet, index) {
  const nextSet = new Set(oldSet);
  if (typeof index === "number") nextSet.add(index);
  return nextSet;
}

export function useSortingVisualizer() {
  const [primary, setPrimary] = useState(function () {
    return makeLane([], DEFAULT_STEP_TEXT);
  });
  const [comparison, setComparison] = useState(function () {
    return makeLane([], DEFAULT_COMPARISON_TEXT);
  });
  const [initialArray, setInitialArray] = useState([]);

  const [algorithm, setAlgorithm] = useState("bubble");
  const [secondaryAlgorithm, setSecondaryAlgorithm] = useState("quick");
  const [speed, setSpeed] = useState(65);
  const [arraySize, setArraySize] = useState(36);
  const [isComparisonMode, setIsComparisonMode] = useState(false);

  const [isSorting, setIsSorting] = useState(false);
  const [statusTone, setStatusTone] = useState("ready");
  const [statusMessage, setStatusMessage] = useState(
    "Generate an array, choose an algorithm, and start the run."
  );

  const primaryTimerRef = useRef(null);
  const comparisonTimerRef = useRef(null);
  const timerIntervalRef = useRef(null);

  const delay = Math.max(10, 230 - speed * 2.1);

  useEffect(function () {
    generateArray();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arraySize]);

  useEffect(function () {
    return stopTimer;
  }, []);

  function resetLane(lane, explanation) {
    return makeLane(lane.array, explanation);
  }

  function clearRunState() {
    stopTimer();
    primaryTimerRef.current = null;
    comparisonTimerRef.current = null;

    setPrimary(function (lane) {
      return resetLane(lane, DEFAULT_STEP_TEXT);
    });
    setComparison(function (lane) {
      return resetLane(lane, DEFAULT_COMPARISON_TEXT);
    });
  }

  function generateArray() {
    const nextArray = createRandomArray(arraySize);

    setInitialArray(nextArray);
    setPrimary(makeLane(nextArray, DEFAULT_STEP_TEXT));
    setComparison(makeLane(nextArray, DEFAULT_COMPARISON_TEXT));
    stopTimer();
    primaryTimerRef.current = null;
    comparisonTimerRef.current = null;
    setStatusTone("ready");
    setStatusMessage("Ready with a fresh randomized array.");
  }

  function reset() {
    setPrimary(makeLane(initialArray, DEFAULT_STEP_TEXT));
    setComparison(makeLane(initialArray, DEFAULT_COMPARISON_TEXT));
    stopTimer();
    primaryTimerRef.current = null;
    comparisonTimerRef.current = null;
    setStatusTone("ready");
    setStatusMessage("Visualization reset to the latest generated array.");
  }

  function clearHighlights() {
    setPrimary(function (lane) {
      return { ...lane, highlights: emptyHighlights() };
    });
    setComparison(function (lane) {
      return { ...lane, highlights: emptyHighlights() };
    });
  }

  function stopTimer() {
    if (!timerIntervalRef.current) return;
    clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = null;
  }

  function startTimer() {
    stopTimer();

    const now = performance.now();
    primaryTimerRef.current = now;
    comparisonTimerRef.current = isComparisonMode ? now : null;

    timerIntervalRef.current = setInterval(function () {
      updateTimers();
    }, 100);
  }

  function updateTimers() {
    const now = performance.now();

    if (primaryTimerRef.current !== null) {
      setPrimary(function (lane) {
        return { ...lane, elapsedMs: now - primaryTimerRef.current };
      });
    }

    if (comparisonTimerRef.current !== null) {
      setComparison(function (lane) {
        return { ...lane, elapsedMs: now - comparisonTimerRef.current };
      });
    }
  }

  function finishPrimaryTimer() {
    if (primaryTimerRef.current === null) return;

    const elapsedMs = performance.now() - primaryTimerRef.current;
    primaryTimerRef.current = null;

    setPrimary(function (lane) {
      return { ...lane, elapsedMs };
    });
  }

  function finishComparisonTimer() {
    if (comparisonTimerRef.current === null) return;

    const elapsedMs = performance.now() - comparisonTimerRef.current;
    comparisonTimerRef.current = null;

    setComparison(function (lane) {
      return { ...lane, elapsedMs };
    });
  }

  async function fetchSteps(sourceArray, selectedAlgorithm) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ array: sourceArray, algorithm: selectedAlgorithm }),
    });
    const data = await response.json().catch(function () {
      return null;
    });

    if (!response.ok || !data) {
      throw new Error(
        data?.detail || `The backend did not return valid sorting steps. Check ${API_URL}.`
      );
    }

    return data.steps;
  }

  function applyStep(oldLane, step, stepNumber, totalSteps) {
    const nextLane = {
      ...oldLane,
      array: step.array || oldLane.array,
      currentStep: stepNumber,
      explanation: describeStep(step, stepNumber, totalSteps),
      highlights: emptyHighlights(),
    };

    if (step.type === "compare") {
      nextLane.highlights.activeIndices = step.indices || [];
      nextLane.comparisons += 1;
    }

    if (step.type === "swap") {
      nextLane.highlights.swapIndices = step.indices || [];
      nextLane.swaps += 1;
    }

    if (step.type === "overwrite") nextLane.highlights.overwriteIndex = step.index;
    if (step.type === "pivot") nextLane.highlights.pivotIndex = step.index;
    if (step.type === "minimum") nextLane.highlights.minimumIndex = step.index;
    if (step.type === "current") nextLane.highlights.currentIndex = step.index;

    if (step.type === "sorted") {
      nextLane.sortedIndices = addSortedIndex(oldLane.sortedIndices, step.index);
    }

    return nextLane;
  }

  function setLoadedMessage(primaryCount, comparisonCount) {
    if (isComparisonMode) {
      setStatusMessage(`Comparing ${primaryCount} steps against ${comparisonCount} steps.`);
      return;
    }

    setStatusMessage(`Playing ${primaryCount} animation steps.`);
  }

  async function startSorting() {
    if (isSorting || primary.array.length === 0) return;

    const sourceArray = [...primary.array];

    setIsSorting(true);
    clearRunState();
    setStatusTone("running");
    setStatusMessage("Requesting animation steps from the Python backend...");

    try {
      const primarySteps = await fetchSteps(sourceArray, algorithm);
      let comparisonSteps = [];

      if (isComparisonMode) {
        comparisonSteps = await fetchSteps(sourceArray, secondaryAlgorithm);
      }

      setPrimary(function (lane) {
        return { ...lane, steps: primarySteps, totalSteps: primarySteps.length };
      });
      setComparison(function (lane) {
        return {
          ...lane,
          array: sourceArray,
          steps: comparisonSteps,
          totalSteps: comparisonSteps.length,
        };
      });

      startTimer();
      setLoadedMessage(primarySteps.length, comparisonSteps.length);
      await playSteps(primarySteps, comparisonSteps, sourceArray.length);
    } catch (error) {
      setStatusTone("error");
      setStatusMessage(
        `${error.message} Start the FastAPI server, then run the visualization again.`
      );
    } finally {
      clearHighlights();
      stopTimer();
      setIsSorting(false);
    }
  }

  async function playSteps(primarySteps, comparisonSteps, arrayLength) {
    const playbackLength = Math.max(primarySteps.length, comparisonSteps.length);

    for (let index = 0; index < playbackLength; index += 1) {
      const primaryStep = primarySteps[index];
      const comparisonStep = comparisonSteps[index];

      if (primaryStep) {
        setPrimary(function (lane) {
          return applyStep(lane, primaryStep, index + 1, primarySteps.length);
        });

        if (index + 1 === primarySteps.length) {
          finishPrimaryTimer();
        }
      }

      if (comparisonStep) {
        setComparison(function (lane) {
          return applyStep(lane, comparisonStep, index + 1, comparisonSteps.length);
        });

        if (index + 1 === comparisonSteps.length) {
          finishComparisonTimer();
        }
      }

      await sleep(delay);
      clearHighlights();
    }

    finishSorting(arrayLength);
  }

  function finishSorting(arrayLength) {
    const sortedIndices = Array.from({ length: arrayLength }, function (_, index) {
      return index;
    });

    setPrimary(function (lane) {
      return { ...lane, sortedIndices: new Set(sortedIndices) };
    });
    setComparison(function (lane) {
      return { ...lane, sortedIndices: new Set(sortedIndices) };
    });

    setStatusTone("complete");
    setStatusMessage("Sorting complete.");
    finishPrimaryTimer();
    finishComparisonTimer();
    stopTimer();
  }

  const displayedStep = Math.max(primary.currentStep, comparison.currentStep);
  const displayedTotal = Math.max(primary.totalSteps, comparison.totalSteps);

  return {
    algorithm,
    secondaryAlgorithm,
    isComparisonMode,
    statusTone,
    statusMessage,
    displayedStep,
    displayedTotal,
    statusLabel: getStatusLabel(statusTone, isSorting),
    controls: {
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
    },
    primaryLane: makeViewLane(primary, algorithm),
    comparisonLane: makeViewLane(comparison, secondaryAlgorithm),
  };
}

function makeViewLane(lane, algorithm) {
  return {
    stats: {
      comparisons: lane.comparisons,
      swaps: lane.swaps,
      arraySize: lane.array.length,
      algorithm,
      currentStep: lane.currentStep,
      totalSteps: lane.totalSteps,
      elapsedTime: formatElapsedTime(lane.elapsedMs),
    },
    bars: {
      array: lane.array,
      activeIndices: lane.highlights.activeIndices,
      swapIndices: lane.highlights.swapIndices,
      overwriteIndex: lane.highlights.overwriteIndex,
      pivotIndex: lane.highlights.pivotIndex,
      minimumIndex: lane.highlights.minimumIndex,
      currentIndex: lane.highlights.currentIndex,
      sortedIndices: lane.sortedIndices,
    },
    explanation: {
      currentStep: lane.currentStep,
      totalSteps: lane.totalSteps,
      explanation: lane.explanation,
      hasSteps: lane.steps.length > 0,
    },
  };
}
