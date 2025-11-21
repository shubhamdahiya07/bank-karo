import React, { useState } from 'react'
import vectorLeft from '../assets/VectorLeft.png'
import vectorRight from '../assets/VectorRight.png'
import card1 from '../assets/Cards.png'
import card2 from '../assets/Cards (1).png'
import card3 from '../assets/Cards (2).png'

function PopularCards() {
  const [activePill, setActivePill] = useState('Featured')

  const pills = ['Featured', 'Cashback', 'Rewards', 'Fuel', 'Business']

  const cards = [
    {
      id: 1,
      image: card1,
      name: 'IDFC First Power Plus Credit Card',
      tags: ['FUEL', 'AIRPORT LOUNGE', 'GROCERY SHOPPING', 'UTILITY BILLS'],
      features: [
        { title: 'Lifetime-Free Card', desc: 'No joining or annual fees' },
        { title: 'Fuel Savings', desc: 'Up to 0.5% savings on fuel at HPCL pumps through rewards and surcharge waivers' }
      ],
      applyText: 'Apply Now'
    },
    {
      id: 2,
      image: card2,
      name: 'SBI BPCL Credit Card',
      tags: ['FUEL'],
      features: [
        { title: '4.25% Value Back', desc: 'on BPCL Fuel Spends capped at 1,300 Reward Points per billing cycle' },
        { title: '5X Reward Points', desc: 'on Everyday Spends for every 100 spent on groceries, departmental stores and dining' }
      ],
      applyText: 'Apply Now'
    },
    {
      id: 3,
      image: card3,
      name: 'Axis IOCL Credit Card',
      tags: ['FUEL', 'SHOPPING', 'DINING'],
      features: [
        { title: 'Accelerated Reward Points on Fuel Purchases', desc: 'Earn 4% value back as Accelerated Points on fuel transactions at Indian Oil outlets' },
        { title: 'Reward Points on Every Spend', desc: 'Earn 1% reward points on all purchases except fuel, utilities, and insurance' }
      ],
      applyText: 'Apply Now'
    }
  ]

  return (
    <div className="bk-popular-cards">
      <div className="bk-popular-cards-header-wrapper">
        <img src={vectorLeft} alt="Vector Left" className="bk-popular-cards-vector-left" />
        <h2 className="bk-popular-cards-title">Popular Credit Cards</h2>
        <img src={vectorRight} alt="Vector Right" className="bk-popular-cards-vector-right" />
      </div>
      <div className="bk-popular-cards-pills">
        {pills.map((pill) => (
          <button
            key={pill}
            className={`bk-pill-btn ${activePill === pill ? 'bk-pill-btn-active' : ''}`}
            onClick={() => setActivePill(pill)}
          >
            {pill}
          </button>
        ))}
      </div>
      <div className="bk-popular-cards-content">
        {cards.map((card) => (
          <div key={card.id} className="bk-credit-card">
            <div className="bk-credit-card-image-container">
              <img src={card.image} alt={card.name} className="bk-credit-card-image" />
              <button className="bk-credit-card-apply-btn bk-credit-card-apply-btn--desktop">{card.applyText}</button>
            </div>
            <h3 className="bk-credit-card-name">{card.name}</h3>
            <div className="bk-credit-card-tags">
              {card.tags.map((tag, index) => (
                <span key={index} className="bk-credit-card-tag">{tag}</span>
              ))}
            </div>
            <div className="bk-credit-card-features">
              {card.features.map((feature, index) => (
                <div key={index} className="bk-credit-card-feature">
                  <h4 className="bk-credit-card-feature-title">{feature.title}</h4>
                  <p className="bk-credit-card-feature-desc">{feature.desc}</p>
                </div>
              ))}
            </div>
            <button className="bk-credit-card-apply-btn bk-credit-card-apply-btn--mobile">{card.applyText}</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PopularCards
