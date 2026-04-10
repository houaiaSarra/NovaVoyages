function Navbar({ isScrolled, isMenuOpen, onToggleMenu, onNavigate, onBookNow }) {
  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <div className="container nav-container">
        <div className="logo">NOVA VOYAGES</div>
        <button
          className="mobile-menu"
          id="mobileMenuBtn"
          onClick={onToggleMenu}
          aria-label="Toggle navigation menu"
        >
          <i className="fas fa-bars"></i>
        </button>
        <div className={`nav-links ${isMenuOpen ? 'show' : ''}`} id="navLinks">
          <a href="#home" onClick={(e) => onNavigate(e, 'home')}>
            Home
          </a>
          <a href="#destinations" onClick={(e) => onNavigate(e, 'destinations')}>
            Destinations
          </a>
          <a href="#services" onClick={(e) => onNavigate(e, 'services')}>
            Services
          </a>
          <a href="#testimonials" onClick={(e) => onNavigate(e, 'testimonials')}>
            Stories
          </a>
          <a href="#contact" onClick={(e) => onNavigate(e, 'contact')}>
            Contact
          </a>
          <a href="#book" className="btn-book-nav" id="bookNowNav" onClick={onBookNow}>
            Book Now
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
