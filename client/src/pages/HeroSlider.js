import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    bg: "assets/img/hero/hero-2.jpg",
    title: "Designing Your Digital Success",
    subtitle: "Ideal Infotech",
    description:
      "From captivating designs to seamless functionality, we're dedicated to architecting your online presence for maximum impact and success.",
  },
  {
    id: 2,
    bg: "assets/img/hero/hero-1.jpg",
    title: "Elevating Web Experiences",
    subtitle: "Ideal Infotech",
    description:
      "We transform your vision into a reality that resonates with your audience and drives tangible results.",
  },
  {
    id: 3,
    bg: "assets/img/hero/hero-3.jpg",
    title: "Inspiring Digital Journeys",
    subtitle: "Ideal Infotech",
    description:
      "Let us be your partner in shaping your digital success story.",
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{ backgroundImage: `url(${slide.bg})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="container mx-auto h-full flex items-center">
            <div className="text-white max-w-2xl px-4">
              <h5 className="text-xl mb-2">{slide.subtitle}</h5>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {slide.title}
              </h1>
              <p className="mb-6">{slide.description}</p>
              <div className="flex gap-4">
                <Link
                  to="/about"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded transition"
                >
                  Explore More
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3 border border-white hover:bg-white hover:text-black rounded transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 transition"
      >
        &#8592;
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 transition"
      >
        &#8594;
      </button>
    </section>
  );
}

export default HeroSlider;
