import React from 'react'
import goldPodium from '../assets/gold-podium-with-silk-waving-background-2023-11-27-04-55-57-utc.mp4'
import templeGate from '../assets/templeGate.png'
import cardSwash from '../assets/cardSwash.gif'
import grid from '../assets/grid.png'

function CompareCards() {
  return (
    <div className="bk-compare-cards">
      <div className="bk-compare-cards-content-wrapper">
        <div className="bk-compare-cards-video-container">
          <video 
            className="bk-compare-cards-video" 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src={goldPodium} type="video/mp4" />
          </video>
          <div className="bk-compare-overlay"></div>
        </div>
        <img src={grid} alt="Grid" className="bk-grid" />
        <img src={templeGate} alt="Temple Gate" className="bk-temple-gate" />
        <img src={cardSwash} alt="Card Swash" className="bk-card-swash" />
        <div className="bk-compare-cards-text">
          <h2 className="bk-compare-cards-heading">Compare Cards</h2>
          <h3 className="bk-compare-cards-subheading">Uncover hidden benefits and find the perfect card for your financial goals.</h3>
          <button className="bk-compare-now-btn">+ Compare Now</button>
        </div>
      </div>
    </div>
  )
}

export default CompareCards
