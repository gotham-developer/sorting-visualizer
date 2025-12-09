import ComplexityTable from './ComplexityTable.jsx';

function AlgorithmInfo({ algorithm }) {
  /* Show graceful fallback while algorithm loads */
  if (!algorithm) {
    return (
      <section className='card shadow-sm border-0 h-100'>
        <div className='card-body'>
          <p className='text-muted small'>Loading algorithm info...</p>
        </div>
      </section>
    );
  }

  /* Safe extraction of description array */
  const description = Array.isArray(algorithm.description) ? algorithm.description : [];

  /* Future-proof: allow optional usage hints if API adds them */
  const usageHints = Array.isArray(algorithm.usageHints) ? algorithm.usageHints : [];

  return (
    <section className='card shadow-sm border-0 h-100'>
      <div className='card-body'>
        {/* Section header */}
        <h2 className='h6 mb-3 text-uppercase text-muted'>Algorithm Overview</h2>

        {/* Render description paragraphs safely */}
        {description.length > 0 ? (
          description.map((text, index) => (
            <p key={index} className='small text-body-secondary mb-2'>
              {text}
            </p>
          ))
        ) : (
          <p className='small text-muted'>No description available.</p>
        )}

        <div className='row mt-3 g-3'>
          {/* Stability & In-place properties */}
          <div className='col-sm-6'>
            <h3 className='small text-uppercase text-muted mb-1'>Properties</h3>

            <ul className='list-unstyled small mb-0'>
              <li>
                {/* Stable property */}
                <span className='text-muted'>Stable:&nbsp;</span>
                <span className='fw-semibold'>{algorithm.stable ? 'Yes' : 'No'}</span>
              </li>

              <li>
                {/* In-place property */}
                <span className='text-muted'>In-place:&nbsp;</span>
                <span className='fw-semibold'>{algorithm.inPlace ? 'Yes' : 'No'}</span>
              </li>
            </ul>
          </div>

          {/* Time & Space Complexity Table */}
          <div className='col-sm-6'>
            <h3 className='small text-uppercase text-muted mb-1'>Time & Space</h3>
            <ComplexityTable complexity={algorithm.complexity} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AlgorithmInfo;
