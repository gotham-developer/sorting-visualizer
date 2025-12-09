function BarVisualizer({ array, highlight }) {
  /* Show fallback message if array is empty */
  if (!array || array.length === 0) {
    return <div className='visualizer-empty text-muted small'>Generate an array to start visualizing.</div>;
  }

  /* Compute max for height scaling */
  const maxVal = Math.max(...array, 1); // {/* Prevent div by zero */}

  return (
    <div className='visualizer-shell'>
      <div className='visualizer-bars'>
        {array.map((value, index) => {
          /* Convert value → bar height percentage */
          const heightPercent = (value / maxVal) * 100;

          /* Determine highlight state */
          const isFrom = highlight?.from === index;
          const isTo = highlight?.to === index;

          /* Build dynamic bar classes */
          const classNames = ['visual-bar'];
          if (isFrom) classNames.push('bar-from');
          if (isTo) classNames.push('bar-to');

          return (
            <div
              key={index}
              className={classNames.join(' ')}
              style={{
                height: `${Math.max(5, heightPercent)}%`, // {/* Ensure minimum height */}
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default BarVisualizer;
