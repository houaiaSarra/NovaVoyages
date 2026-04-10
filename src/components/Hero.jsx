function Hero({ onExplore }) {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Escape to Extraordinary</h1>
        <p>Luxury travel curated by Nova Voyages - where every journey becomes a timeless memory.</p>
        <button className="btn-explore" id="exploreBtn" onClick={onExplore}>
          Explore Dream Escapes -
        </button>
      </div>
    </section>
  )
}

export default Hero
