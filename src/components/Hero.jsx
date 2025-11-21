import React from 'react'
import heroCardAnimation from '../assets/heroCardAnimation.gif';
import whitePillar from '../assets/white-pillar.png';
import waveVideo from '../assets/wave-animation-gold-2023-11-27-05-27-54-utc.mp4'

export default function Hero() {
  return (
          <div className="bk-hero-video">
            <video id="bk-hero-video-player" className="bk-hero-video__player" src={waveVideo} autoPlay muted loop playsInline aria-hidden="true" />
            <div className="bk-hero-section">
              <div className="bk-hero-content">
                <h1 className="bk-hero-title">India’s Smartest<br/>Credit Card Platform</h1>
                <button className="bk-hero-cta">Explore Cards</button>
              </div>
              <div className="bk-hero-card-animation">
                <img src={heroCardAnimation} alt="Hero Card Animation" />
                <img src={whitePillar} alt="White Pillar" />
              </div>
            </div>
          </div>
  )
}
