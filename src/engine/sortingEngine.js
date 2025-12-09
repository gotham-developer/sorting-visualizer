import {
  bubbleSortMoves,
  heapSortMoves,
  insertionSortMoves,
  mergeSortMoves,
  quickSortMoves,
  selectionSortMoves,
} from './sortingMoves.js';

/* Mapping algorithm IDs to their respective move generators */
const ALGO_MOVES = {
  bubble: bubbleSortMoves,
  insertion: insertionSortMoves,
  selection: selectionSortMoves,
  merge: mergeSortMoves,
  quick: quickSortMoves,
  heap: heapSortMoves,
};

export function getMovesForAlgorithm(id, array) {
  /* Create a safe working copy of the input array */
  const arr = Array.isArray(array) ? [...array] : [];

  /* Convert ID to lowercase for consistent lookup */
  const normalizedId = String(id).toLowerCase();

  /* Retrieve sorting handler for this algorithm */
  const handler = ALGO_MOVES[normalizedId];

  if (!handler) {
    console.warn(`Unknown sorting algorithm: "${id}"`); // {/* Fallback warning */}
    return [];
  }

  /* Generate and return move sequence */
  return handler(arr);
}
