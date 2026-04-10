import { useMemo, useState } from 'react'

function parsePrice(priceText) {
  const numeric = Number(priceText.replace(/[^\d.]/g, ''))
  return Number.isFinite(numeric) ? numeric : 0
}

function formatMoney(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

function BookNow({ destination, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    travelers: 2,
    notes: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const billing = useMemo(() => {
    const basePrice = parsePrice(destination.price)
    const travelers = Number(formData.travelers) || 1
    const serviceFee = Math.round(basePrice * travelers * 0.08)
    const total = basePrice * travelers + serviceFee
    return { basePrice, travelers, serviceFee, total }
  }, [destination.price, formData.travelers])

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <div className="booknow-page">
      <div className="container">
        <div className="booknow-header">
          <h2>Book Your Journey</h2>
          <button className="booknow-close" onClick={onClose}>
            Back
          </button>
        </div>

        <div className="booknow-grid">
          <form className="booknow-card" onSubmit={handleSubmit}>
            <h3>Client Information</h3>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              required
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
            />

            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              required
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />

            <label htmlFor="travelers">Travelers</label>
            <input
              id="travelers"
              type="number"
              min="1"
              max="12"
              required
              value={formData.travelers}
              onChange={(e) => updateField('travelers', e.target.value)}
            />

            <label htmlFor="notes">Special Requests</label>
            <textarea
              id="notes"
              rows="4"
              value={formData.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Any preferences for hotels, food, activities..."
            />

            <button type="submit" className="btn-book-destination">
              Confirm Booking
            </button>

            {isSubmitted ? (
              <p className="booknow-success">
                Booking request sent for {destination.name}. Our team will contact you soon.
              </p>
            ) : null}
          </form>

          <aside className="booknow-card billing-card">
            <h3>Billing</h3>
            <div className="billing-line">
              <span>Destination</span>
              <strong>{destination.name}</strong>
            </div>
            <div className="billing-line">
              <span>Base price</span>
              <strong>{formatMoney(billing.basePrice)}</strong>
            </div>
            <div className="billing-line">
              <span>Travelers</span>
              <strong>x{billing.travelers}</strong>
            </div>
            <div className="billing-line">
              <span>Service fee (8%)</span>
              <strong>{formatMoney(billing.serviceFee)}</strong>
            </div>
            <div className="billing-total">
              <span>Total</span>
              <strong>{formatMoney(billing.total)}</strong>
            </div>
            <p className="billing-note">
              Final taxes and local fees may vary based on travel dates and destination regulations.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default BookNow
