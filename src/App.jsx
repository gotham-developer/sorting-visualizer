import { useEffect, useMemo, useState } from 'react';
import { loadAlgorithms } from './api/algorithmsApi.js';
import AlgorithmInfo from './components/AlgorithmInfo.jsx';
import AppNavbar from './components/AppNavbar.jsx';
import BarVisualizer from './components/BarVisualizer.jsx';
import CodeTabs from './components/CodeTabs.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import Footer from './components/Footer.jsx';
import { getMovesForAlgorithm } from './engine/sortingEngine.js';

/* Default UI values */
const DEFAULT_SIZE = 40;
const DEFAULT_SPEED = 80;

/* Allowed slider limits */
const MIN_SIZE = 10;
const MAX_SIZE = 100;
const MIN_SPEED = 1;
const MAX_SPEED = 200;

function App() {
  /* Algorithm metadata from API */
  const [algorithmsMap, setAlgorithmsMap] = useState({});
  const [algoOrder, setAlgoOrder] = useState([]);
  const [currentAlgoId, setCurrentAlgoId] = useState(null);

  /* Visualizer state */
  const [array, setArray] = useState([]);
  const [moves, setMoves] = useState([]);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [arraySize, setArraySize] = useState(DEFAULT_SIZE);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [highlight, setHighlight] = useState(null);

  /* Load algorithm definitions once from API */
  useEffect(() => {
    (async () => {
      const { algorithmsMap, order } = await loadAlgorithms();

      setAlgorithmsMap(algorithmsMap);
      setAlgoOrder(order);

      if (order.length > 0) {
        const firstAlgoId = algorithmsMap[order[0]].id;
        setCurrentAlgoId(firstAlgoId); // {/* Set first algorithm as default */}
      }
    })();
  }, []);

  /* Resolve current algorithm object */
  const currentAlgorithm = useMemo(() => {
    if (!currentAlgoId) return null;
    return Object.values(algorithmsMap).find((a) => a.id === currentAlgoId) || null;
  }, [currentAlgoId, algorithmsMap]);

  /* Clamp array size safely */
  const clampSize = (n) => Math.min(MAX_SIZE, Math.max(MIN_SIZE, n));

  /* Generate a uniformly distributed random array */
  const generateArray = (size = arraySize) => {
    const n = clampSize(size);

    const arr = Array.from({ length: n }, (_, i) => i + 1);

    // {/* Fisher-Yates shuffle */}
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // {/* Reset animation state */}
    setArraySize(n);
    setArray(arr);
    setMoves([]);
    setCurrentMoveIndex(0);
    setIsPlaying(false);
    setIsDone(false);
    setHighlight(null);
  };

  /* Generate initial array when algorithms are successfully loaded */
  useEffect(() => {
    if (Object.keys(algorithmsMap).length > 0) {
      generateArray(DEFAULT_SIZE);
    }
  }, [algorithmsMap]);

  /* Main animation loop */
  useEffect(() => {
    if (!isPlaying) return;

    if (!moves.length || currentMoveIndex >= moves.length) {
      setIsPlaying(false);
      setIsDone(true);
      setHighlight(null);
      return;
    }

    const move = moves[currentMoveIndex];

    const timer = setTimeout(() => {
      setArray((prev) => {
        const arr = [...prev];

        if (move.type === 'swap') {
          const [i, j] = move.indices;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setHighlight({ from: i, to: j }); // {/* highlight swapped bars */}
        } else if (move.type === 'overwrite') {
          const [i] = move.indices;
          arr[i] = move.value;
          setHighlight({ from: i, to: i }); // {/* highlight overwritten bar */}
        } else if (move.type === 'compare') {
          const [i, j] = move.indices;
          setHighlight({ from: i, to: j }); // {/* highlight comparison */}
        }

        return arr;
      });

      setCurrentMoveIndex((idx) => idx + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isPlaying, moves, currentMoveIndex, speed]);

  /* Prepare move list for selected algorithm */
  const prepareMoves = () => {
    if (!currentAlgorithm) return;
    const result = getMovesForAlgorithm(currentAlgorithm.id, array);
    setMoves(result);
    setCurrentMoveIndex(0);
    setIsDone(false);
  };

  /* Controls — play animation */
  const handlePlay = () => {
    if (isDone) return;
    if (!moves.length) prepareMoves();
    setIsPlaying(true);
  };

  /* Controls — pause animation */
  const handlePause = () => setIsPlaying(false);

  /* Controls — reset entire visualizer to defaults */
  const handleReset = () => {
    setIsPlaying(false);
    setMoves([]);
    setCurrentMoveIndex(0);
    setIsDone(false);
    setHighlight(null);
    setArraySize(DEFAULT_SIZE);
    setSpeed(DEFAULT_SPEED);
    generateArray(DEFAULT_SIZE); // {/* reset array */}
  };

  /* Controls — step through animation manually */
  const handleStep = () => {
    if (!moves.length) prepareMoves();

    if (currentMoveIndex >= moves.length) {
      setIsDone(true);
      setIsPlaying(false);
      return;
    }

    const move = moves[currentMoveIndex];

    setArray((prev) => {
      const arr = [...prev];

      if (move.type === 'swap') {
        const [i, j] = move.indices;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setHighlight({ from: i, to: j });
      } else if (move.type === 'overwrite') {
        const [i] = move.indices;
        arr[i] = move.value;
        setHighlight({ from: i, to: i });
      } else if (move.type === 'compare') {
        const [i, j] = move.indices;
        setHighlight({ from: i, to: j });
      }

      return arr;
    });

    setCurrentMoveIndex((idx) => idx + 1);
  };

  /* Controls — update array size */
  const handleSizeChange = (size) => {
    if (isPlaying) return; // {/* Prevent resizing mid-animation */}
    generateArray(size);
  };

  /* Controls — change sorting algorithm */
  const handleAlgorithmChange = (id) => {
    if (isPlaying) return;
    setCurrentAlgoId(id);
    setMoves([]);
    setCurrentMoveIndex(0);
    setIsDone(false);
  };

  /* Compute progress percentage for UI */
  const completionPercent = useMemo(() => {
    if (!moves.length) return 0;
    return Math.round((currentMoveIndex / moves.length) * 100);
  }, [moves.length, currentMoveIndex]);

  /* Loading screen before first algorithm is available */
  if (!currentAlgorithm) {
    return (
      <div className='d-flex justify-content-center align-items-center vh-100'>
        <h3 className='text-muted'>Loading algorithms...</h3>
      </div>
    );
  }

  return (
    <div className='app-shell d-flex flex-column min-vh-100 bg-body'>
      {/* Navigation bar */}
      <AppNavbar
        algorithms={algoOrder.map((key) => ({
          id: algorithmsMap[key].id,
          name: algorithmsMap[key].name,
        }))}
        currentAlgoId={currentAlgoId}
        onAlgorithmChange={handleAlgorithmChange}
      />

      {/* Main content area */}
      <main className='flex-grow-1 py-3 py-md-4'>
        <div className='container-fluid px-3 px-md-4'>
          <div className='row g-3 g-lg-4'>
            <div className='col-12 col-xl-8'>
              <section className='card shadow-sm border-0 mb-3 visualizer-card'>
                <div className='card-body'>
                  {/* Algorithm title + progress */}
                  <div className='d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2'>
                    <div>
                      <h1 className='h3 mb-1 text-primary fw-semibold'>{currentAlgorithm.name}</h1>
                    </div>

                    <div className='text-md-end small text-muted'>
                      <span className='me-2'>Progress:</span>
                      <span className='fw-semibold'>{completionPercent}%</span>
                    </div>
                  </div>

                  {/* Bars visualizer */}
                  <BarVisualizer array={array} highlight={highlight} />
                </div>
              </section>
            </div>

            {/* Control Panel */}
            <div className='col-12 col-xl-4'>
              <ControlPanel
                arraySize={arraySize}
                minSize={MIN_SIZE}
                maxSize={MAX_SIZE}
                speed={speed}
                minSpeed={MIN_SPEED}
                maxSpeed={MAX_SPEED}
                isPlaying={isPlaying}
                isDone={isDone}
                onSizeChange={handleSizeChange}
                onSpeedChange={setSpeed}
                onPlay={handlePlay}
                onPause={handlePause}
                onReset={handleReset}
                onStep={handleStep}
              />
            </div>
          </div>

          {/* Algorithm info + code viewer */}
          <div className='row g-3 g-lg-4 mt-1 mt-md-3'>
            <div className='col-12 col-xl-7'>
              <AlgorithmInfo algorithm={currentAlgorithm} />
            </div>

            <div className='col-12 col-xl-5'>
              <CodeTabs algorithm={currentAlgorithm} />
            </div>
          </div>
        </div>
      </main>

      {/* Page footer */}
      <Footer />
    </div>
  );
}

export default App;
