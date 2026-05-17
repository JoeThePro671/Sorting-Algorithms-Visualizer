const algorithmData = {
  bubble: {
    name: "Bubble Sort",
    description:
      "Repeatedly compares adjacent values and swaps them when they are out of order. Larger values rise to the end of the list after each pass.",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
  },
  selection: {
    name: "Selection Sort",
    description:
      "Scans the unsorted section to find the smallest value, then places it at the next sorted position.",
    best: "O(n^2)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
  },
  insertion: {
    name: "Insertion Sort",
    description:
      "Builds a sorted prefix by taking each new value and inserting it into the correct position among earlier values.",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
  },
  merge: {
    name: "Merge Sort",
    description:
      "Divides the array into smaller halves, sorts them recursively, then merges the halves back into sorted order.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
  },
  quick: {
    name: "Quick Sort",
    description:
      "Chooses a pivot, partitions smaller and larger values around it, then recursively sorts each partition.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n^2)",
    space: "O(log n)",
  },
};

export default algorithmData;
