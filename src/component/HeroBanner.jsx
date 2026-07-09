import "../style/Hero.css";
import { useEffect, useRef, useState } from "react";

import heroShoe from "../assets/nike.avif";
import pumomen from "../assets/pumomen.avif";
import pumowomen from "../assets/pumo women.avif";

function Hero() {
  const images = [heroShoe, pumomen, pumowomen];


  const sliderImages = [
    images[images.length - 1],
    ...images,
    images[0],
  ];

  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);

  const sliderRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

 
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transition = transition
        ? "transform 0.7s ease-in-out"
        : "none";
    }
  }, [transition]);

  
  const handleTransitionEnd = () => {
    if (current === sliderImages.length - 1) {
      setTransition(false);
      setCurrent(1);
    }

    if (current === 0) {
      setTransition(false);
      setCurrent(images.length);
    }
  };


  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
        });
      });
    }
  }, [transition]);

  return (
    <section className="hero">
      <div className="hero-left">
        <p className="tag">NEW COLLECTION 2026</p>

        <h1>
          Step Into <span>Style</span>
        </h1>

        <p className="desc">
          Discover premium sneakers designed for comfort,
          performance and everyday fashion.
        </p>

        <div className="hero-buttons">
          <button className="shop-btn">Shop Now</button>
          <button className="explore-btn">Explore</button>
        </div>
      </div>

      <div className="hero-right">
        <div
          ref={sliderRef}
          className="slider"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {sliderImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="shoe"
              className="slide"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;