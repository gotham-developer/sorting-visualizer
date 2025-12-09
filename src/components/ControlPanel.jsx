function ControlPanel({
  arraySize,
  minSize,
  maxSize,
  speed,
  minSpeed,
  maxSpeed,
  isPlaying,
  isDone,
  onSizeChange,
  onSpeedChange,
  onPlay,
  onPause,
  onReset,
  onStep,
}) {
  /* Handle array size slider input */
  const handleSizeInput = (e) => {
    onSizeChange(Number(e.target.value)); // {/* Pass numeric size */}
  };

  /* Handle speed slider input */
  const handleSpeedInput = (e) => {
    onSpeedChange(Number(e.target.value)); // {/* Pass numeric speed */}
  };

  return (
    <section className='card shadow-sm border-0'>
      <div className='card-body'>
        <h2 className='h6 mb-3 text-uppercase text-muted'>Controls</h2>

        {/* Array Size Slider */}
        <div className='mb-3'>
          <label className='form-label d-flex justify-content-between align-items-center mb-1'>
            <span>Array Size</span>
            <span className='badge text-bg-light'>{arraySize}</span> {/* Current size indicator */}
          </label>

          <input
            type='range'
            className='form-range'
            min={minSize}
            max={maxSize}
            value={arraySize}
            onChange={handleSizeInput}
          />

          <div className='d-flex justify-content-between text-muted small'>
            <span>{minSize}</span>
            <span>{maxSize}</span>
          </div>
        </div>

        {/* Speed Slider */}
        <div className='mb-3'>
          <label className='form-label d-flex justify-content-between align-items-center mb-1'>
            <span>Speed (lower = faster)</span>
            <span className='badge text-bg-light'>{speed} ms</span> {/* Current speed indicator */}
          </label>

          <input
            type='range'
            className='form-range'
            min={minSpeed}
            max={maxSpeed}
            value={speed}
            onChange={handleSpeedInput}
          />

          <div className='d-flex justify-content-between text-muted small'>
            <span>Fast</span>
            <span>Slow</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className='mb-3 d-flex flex-wrap gap-2'>
          {/* Play / Pause toggle */}
          {!isPlaying && (
            <button type='button' className='btn btn-primary flex-fill' onClick={onPlay} disabled={isDone}>
              Play
            </button>
          )}

          {isPlaying && (
            <button type='button' className='btn btn-outline-primary flex-fill' onClick={onPause}>
              Pause
            </button>
          )}

          {/* Step button */}
          <button type='button' className='btn btn-outline-secondary flex-fill' onClick={onStep} disabled={isPlaying}>
            Step
          </button>

          {/* Reset button */}
          <button type='button' className='btn btn-outline-danger flex-fill' onClick={onReset}>
            Reset
          </button>
        </div>

        {/* Tip section */}
        <p className='text-muted small mb-0'>
          Tip: Use <span className='fw-semibold'>Step</span> to walk through the algorithm like a debugger.
        </p>
      </div>
    </section>
  );
}

export default ControlPanel;
