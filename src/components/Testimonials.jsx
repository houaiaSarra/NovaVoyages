import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

function Testimonials({ testimonials }) {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <h2 className="section-title fade-up">Traveler's Chronicles</h2>
        <p className="section-sub fade-up">What our explorers say about Nova Voyages</p>
        <Swiper
          modules={[Autoplay, Pagination]}
          className="testimonial-swiper fade-up"
          loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.name}>
              <div className="testimonial-card">
                <img src={testimonial.image} alt={testimonial.name} />
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="client-name">- {testimonial.name}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials
