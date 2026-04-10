function Contact({ newsletterEmail, onEmailChange, onSubscribe }) {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="newsletter fade-up">
          <h3>Subscribe to wanderlust</h3>
          <p className="newsletter-sub">Receive exclusive offers & travel inspiration</p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              id="newsEmail"
              value={newsletterEmail}
              onChange={(e) => onEmailChange(e.target.value)}
            />
            <button id="subscribeBtn" onClick={onSubscribe}>
              Join Now -
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
