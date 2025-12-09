function AppNavbar({ algorithms, currentAlgoId, onAlgorithmChange }) {
  return (
    <nav className='navbar navbar-expand-lg navbar-light bg-white shadow-sm'>
      <div className='container-fluid px-3 px-md-4'>
        {/* Branding */}
        <span className='navbar-brand fw-semibold text-primary'>
          Sorting <span className='text-body'>Visualizer</span>
        </span>

        {/* Mobile hamburger toggler */}
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#mainNavbar'
          aria-controls='mainNavbar'
          aria-expanded='false'
          aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon' />
        </button>

        {/* Collapsible navigation container */}
        <div className='collapse navbar-collapse' id='mainNavbar'>
          <ul className='navbar-nav me-auto my-2 my-lg-0'>
            <li className='nav-item d-lg-flex align-items-center'>
              <span className='nav-link text-muted small'>Algorithms:</span>
            </li>
          </ul>

          {/* Algorithm selection dropdown */}
          <div className='d-flex align-items-center gap-2 ms-lg-3 w-100 w-lg-auto'>
            <select
              className='form-select form-select-sm'
              value={currentAlgoId || ''} // {/* Keep dropdown controlled */}
              disabled={!currentAlgoId} // {/* Prevent interaction before load */}
              onChange={(e) => onAlgorithmChange(e.target.value)}>
              {algorithms.map((algo) => (
                <option key={algo.id} value={algo.id}>
                  {algo.shortName || algo.name} {/* Short name if available */}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AppNavbar;
