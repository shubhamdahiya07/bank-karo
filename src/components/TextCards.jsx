import React, { useState, useEffect } from 'react'
import tailoredForYourShopping from '../assets/tailoredForYourShopping.svg'

export default function TextCards() {
  const [activeIndex, setActiveIndex] = useState(0)
  const totalCards = 3

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bk-text-cards">
      <div className="bk-text-cards-wrapper">
        <div className="bk-text-cards-container" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          <img src={tailoredForYourShopping} alt="Tailored for your shopping" className="bk-text-card" />
          <img src={tailoredForYourShopping} alt="Tailored for your shopping" className="bk-text-card" />
          <img src={tailoredForYourShopping} alt="Tailored for your shopping" className="bk-text-card" />
        </div>
      </div>
      <div className="bk-text-cards-dots">
        {[...Array(totalCards)].map((_, index) => (
          <button
            key={index}
            className={`bk-text-card-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to card ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
