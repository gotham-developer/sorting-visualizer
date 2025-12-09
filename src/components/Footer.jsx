function Footer() {
  return (
    <footer className='border-top mt-3 mt-md-4'>
      <div className='container-fluid px-3 px-md-4 py-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 small text-muted'>
        {/* Application branding */}
        <span>Sorting Visualizer Pro &copy; {new Date().getFullYear()}</span>

        {/* Technology attribution */}
        <span>Developed by Gotham Developer using Vite, React & Bootstrap.</span>
      </div>
    </footer>
  );
}

export default Footer;
