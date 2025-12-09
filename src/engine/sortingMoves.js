// A move has the shape:
// { type: 'compare' | 'swap' | 'overwrite', indices: [i, j?], value? }

/* ============================================
   BUBBLE SORT — STANDARD VISUALIZER VERSION
   ============================================ */
export function bubbleSortMoves(arr) {
  const moves = [];
  const n = arr.length;
  let swapped = true;

  while (swapped) {
    swapped = false;

    for (let i = 0; i < n - 1; i++) {
      moves.push({ type: 'compare', indices: [i, i + 1] }); // {/* Compare neighbors */}

      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        moves.push({ type: 'swap', indices: [i, i + 1] }); // {/* Swap */}
        swapped = true;
      }
    }
  }

  return moves;
}

/* ============================================
   INSERTION SORT — STABLE & VISUALIZER SAFE
   ============================================ */
export function insertionSortMoves(arr) {
  const moves = [];

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    /* Shift elements until insertion point is found */
    while (j >= 0 && arr[j] > key) {
      moves.push({ type: 'compare', indices: [j, j + 1] });

      arr[j + 1] = arr[j];
      moves.push({ type: 'overwrite', indices: [j + 1], value: arr[j] });

      j--;
    }

    /* Insert key into correct position */
    arr[j + 1] = key;
    moves.push({ type: 'overwrite', indices: [j + 1], value: key });
  }

  return moves;
}

/* ============================================
   SELECTION SORT — MINIMUM SELECTION APPROACH
   ============================================ */
export function selectionSortMoves(arr) {
  const moves = [];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    /* Find minimum in unsorted portion */
    for (let j = i + 1; j < n; j++) {
      moves.push({ type: 'compare', indices: [j, minIndex] });
      if (arr[j] < arr[minIndex]) minIndex = j;
    }

    /* Swap into correct position */
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      moves.push({ type: 'swap', indices: [i, minIndex] });
    }
  }

  return moves;
}

/* ============================================
   MERGE SORT — VISUALIZER SAFE IMPLEMENTATION
   ============================================ */
export function mergeSortMoves(arr) {
  const moves = [];
  const aux = [...arr]; // {/* Auxiliary array */}

  function mergeSort(lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);

    mergeSort(lo, mid);
    mergeSort(mid + 1, hi);

    merge(lo, mid, hi); // {/* Merge two halves */}
  }

  function merge(lo, mid, hi) {
    let i = lo;
    let j = mid + 1;
    let k = lo;

    /* Merge until one side is exhausted */
    while (i <= mid && j <= hi) {
      moves.push({ type: 'compare', indices: [i, j] });

      if (aux[i] <= aux[j]) {
        arr[k] = aux[i];
        moves.push({ type: 'overwrite', indices: [k], value: aux[i] });
        i++;
      } else {
        arr[k] = aux[j];
        moves.push({ type: 'overwrite', indices: [k], value: aux[j] });
        j++;
      }
      k++;
    }

    /* Copy remaining left side */
    while (i <= mid) {
      arr[k] = aux[i];
      moves.push({ type: 'overwrite', indices: [k], value: aux[i] });
      i++;
      k++;
    }

    /* Copy remaining right side */
    while (j <= hi) {
      arr[k] = aux[j];
      moves.push({ type: 'overwrite', indices: [k], value: aux[j] });
      j++;
      k++;
    }

    /* Sync auxiliary array */
    for (let t = lo; t <= hi; t++) aux[t] = arr[t];
  }

  mergeSort(0, arr.length - 1);
  return moves;
}

/* ============================================
   QUICK SORT — PARTITION-BASED APPROACH
   ============================================ */
export function quickSortMoves(arr) {
  const moves = [];

  function quickSort(lo, hi) {
    if (lo >= hi) return;
    const p = partition(lo, hi);
    quickSort(lo, p - 1); // {/* Left partition */}
    quickSort(p + 1, hi); // {/* Right partition */}
  }

  function partition(lo, hi) {
    const pivot = arr[hi];
    let i = lo;

    /* Partition around pivot */
    for (let j = lo; j < hi; j++) {
      moves.push({ type: 'compare', indices: [j, hi] });

      if (arr[j] <= pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        moves.push({ type: 'swap', indices: [i, j] });
        i++;
      }
    }

    /* Final pivot placement */
    [arr[i], arr[hi]] = [arr[hi], arr[i]];
    moves.push({ type: 'swap', indices: [i, hi] });

    return i;
  }

  quickSort(0, arr.length - 1);
  return moves;
}

/* ============================================
   HEAP SORT — COMPLETE VISUALIZER-SAFE VERSION
   ============================================ */
export function heapSortMoves(arr) {
  const moves = [];
  const n = arr.length;

  /* Heapify subtree rooted at index i */
  function heapify(size, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < size) {
      moves.push({ type: 'compare', indices: [left, largest] });
      if (arr[left] > arr[largest]) largest = left;
    }

    if (right < size) {
      moves.push({ type: 'compare', indices: [right, largest] });
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      moves.push({ type: 'swap', indices: [i, largest] });
      heapify(size, largest); // {/* Recursively heapify affected subtree */}
    }
  }

  /* Build max heap */
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);

  /* Extract max element repeatedly */
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    moves.push({ type: 'swap', indices: [0, i] });

    heapify(i, 0); // {/* Restore heap */}
  }

  return moves;
}
