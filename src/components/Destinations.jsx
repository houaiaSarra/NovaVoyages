import { useMemo, useState } from 'react'

function Destinations({ destinations, onBookDestination }) {
  const [selectedDestinationName, setSelectedDestinationName] = useState(destinations[0]?.name ?? '')

  const selectedDestination = useMemo(
    () => destinations.find((destination) => destination.name === selectedDestinationName),
    [destinations, selectedDestinationName],
  )

  return (
    <section id="destinations">
      <div className="container">
        <h2 className="section-title fade-up">Signature Destinations</h2>
        <p className="section-sub fade-up">
          Handpicked gems that redefine wonder. From Santorini sunsets to Balinese jungles.
        </p>

        <div className="destination-selector fade-up">
          <label htmlFor="destinationSelect">Choose a country</label>
          <select
            id="destinationSelect"
            value={selectedDestinationName}
            onChange={(e) => setSelectedDestinationName(e.target.value)}
          >
            {destinations.map((destination) => (
              <option key={destination.name} value={destination.name}>
                {destination.name}
              </option>
            ))}
          </select>
        </div>

        {selectedDestination ? (
          <div className="destination-details fade-up">
            <div
              className="destination-details-image"
              style={{ backgroundImage: `url('${selectedDestination.image}')` }}
            ></div>
            <div className="destination-details-content">
              <h3>{selectedDestination.name}</h3>
              <p>{selectedDestination.description}</p>
              <div className="price">{selectedDestination.price}</div>
              <button
                className="btn-book-destination"
                onClick={() => onBookDestination(selectedDestination)}
              >
                Book Now
              </button>
            </div>
          </div>
        ) : null}

        <div className="destinations-grid">
          {destinations.map((destination) => (
            <div key={destination.name} className="dest-card fade-up">
              <div
                className="dest-img"
                style={{ backgroundImage: `url('${destination.image}')` }}
              ></div>
              <div className="dest-info">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <div className="price">{destination.price}</div>
                <button
                  className="btn-book-destination card-book-btn"
                  onClick={() => onBookDestination(destination)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Destinations
