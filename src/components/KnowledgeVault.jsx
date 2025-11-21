import React from 'react'
import arrowLeft from '../assets/arrowLeft.svg'
import arrowRight from '../assets/arrowRight.svg'
import cardCrown from '../assets/cardcrown.png'
import cart from '../assets/cart.png'
import plane from '../assets/plane.png'
import meditation from '../assets/meditation.png'

function KnowledgeVault() {
  const articles = [
    {
      image: cardCrown,
      title: 'Best Cashback Credit Cards in India 2024',
      link: 'Learn More'
    },
    {
      image: meditation,
      title: 'Expert Insights: Maximizing Credit Card Rewards with Rohan Bhargava',
      link: 'Learn More'
    },
    {
      image: plane,
      title: 'Comparing the Best Travel Credit Cards: Which One Should You Choose?',
      link: 'Learn More'
    },
    {
      image: cart,
      title: 'Best Credit Cards for Online Shopping in India 2024',
      link: 'Learn More'
    }
  ]

  return (
    <div className="bk-knowledge-vault">
      <div className="bk-knowledge-vault-header">
        <img src={arrowLeft} alt="Arrow Left" className="bk-vault-arrow" />
        <h2 className="bk-knowledge-vault-heading">Knowledge Vault</h2>
        <img src={arrowRight} alt="Arrow Right" className="bk-vault-arrow" />
      </div>
      <div className="bk-vault-grid">
        {articles.map((article, index) => (
          <div key={index} className="bk-vault-card">
            <div className="bk-vault-image-container">
              <img src={article.image} alt={article.title} className="bk-vault-image" />
            </div>
            <h3 className="bk-vault-title">{article.title}</h3>
            <a href="#" className="bk-vault-link">
              {article.link} <span className="bk-vault-arrow-icon">›</span>
            </a>
          </div>
        ))}
      </div>
      <button className="bk-vault-view-all">View All Articles</button>
    </div>
  )
}

export default KnowledgeVault
