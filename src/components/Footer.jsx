function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo footer-logo">NOVA VOYAGES</div>
            <p className="footer-tagline">Luxury reimagined. Explore the world with elegance.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <p>Destinations</p>
            <p>Luxury Hotels</p>
            <p>Travel Guides</p>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <p>Contact Us</p>
            <p>FAQs</p>
            <p>Privacy Policy</p>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <div className="social-icons">
              <a href="#instagram" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#facebook" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#x" aria-label="X">
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="copyright">© {currentYear} Nova Voyages - Where journeys become legends.</div>
      </div>
    </footer>
  )
}

export default Footer
