import React from 'react'
import credits from '../assets/credits.png'

function Contact() {
  return (
    <div className="bk-contact">
      <div className="bk-contact-content">
        <div className="bk-contact-header">
          <h2 className="bk-contact-logo">BANKKARO</h2>
          <p className="bk-contact-tagline">
            "We <span className="bk-contact-highlight">worship</span> excellence. We exist to help you <span className="bk-contact-highlight">achieve</span> the best financial decisions with utmost <span className="bk-contact-highlight">transparency</span>."
          </p>
        </div>

        <div className="bk-contact-columns">
          <div className="bk-contact-column">
            <h3 className="bk-contact-column-title">Blogs</h3>
            <ul className="bk-contact-list">
              <li><a href="#">How to Choose the Right Credit Card</a></li>
              <li><a href="#">Best Credit Cards for Online Shopping</a></li>
              <li><a href="#">Best Credit Cards for Fuel Purchases</a></li>
            </ul>
          </div>

          <div className="bk-contact-column">
            <h3 className="bk-contact-column-title">Features</h3>
            <ul className="bk-contact-list">
              <li><a href="#">Card Kundli</a></li>
              <li><a href="#">Lounge Finder</a></li>
              <li><a href="#">Card Genius</a></li>
              <li><a href="#">Compare Mode</a></li>
            </ul>
          </div>

          <div className="bk-contact-column">
            <h3 className="bk-contact-column-title">About Us</h3>
            <ul className="bk-contact-list">
              <li><a href="#">About BankKaro</a></li>
              <li><a href="#">Vision and Mission</a></li>
              <li><a href="#">Partner and Investor</a></li>
            </ul>
          </div>

          <div className="bk-contact-column">
            <h3 className="bk-contact-column-title">Contact Us</h3>
            <ul className="bk-contact-list">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="bk-contact-column">
            <h3 className="bk-contact-column-title">Legal</h3>
            <ul className="bk-contact-list">
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="bk-contact-credits">
          <img src={credits} alt="Credits" className="bk-credits-image" />
        </div>

      </div>
    </div>
  )
}

export default Contact
