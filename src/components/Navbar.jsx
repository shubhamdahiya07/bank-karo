import React, { useState, useRef, useEffect } from 'react'
import logo from '../assets/bankKaroLogo.svg'
import avatar from '../assets/godOfGold.svg'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const navRef = useRef(null)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null)

  const toggle = () => setOpen((s) => !s)

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  return (
    <header className="bk-navbar">
      <nav className="bk-nav container" ref={navRef}>
        <div className="bk-items">
          <div className={`bk-dropdown ${openDropdown === 'products' ? 'open' : ''}`}>
            <button
              className="bk-nav-link bk-dropdown-toggle"
              aria-expanded={openDropdown === 'products'}
              onClick={() => toggleDropdown('products')}
            >
              Products
              <span className="bk-dropdown-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <div className="bk-dropdown-menu" role="menu">
              <a className="bk-dropdown-item" href="#product-a">Product A</a>
              <a className="bk-dropdown-item" href="#product-b">Product B</a>
              <a className="bk-dropdown-item" href="#product-c">Product C</a>
            </div>
          </div>

          <div className={`bk-dropdown ${openDropdown === 'tools' ? 'open' : ''}`}>
            <button
              className="bk-nav-link bk-dropdown-toggle"
              aria-expanded={openDropdown === 'tools'}
              onClick={() => toggleDropdown('tools')}
            >
              Tools
              <span className="bk-dropdown-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <div className="bk-dropdown-menu" role="menu">
              <a className="bk-dropdown-item" href="#tool-x">Tool X</a>
              <a className="bk-dropdown-item" href="#tool-y">Tool Y</a>
              <a className="bk-dropdown-item" href="#tool-z">Tool Z</a>
            </div>
          </div>

          <a href="#home" className="bk-logo-wrap">
            <img src={logo} alt="BankKaro" className="bk-logo" />
            <span className="bk-logo-text">BANKKARO</span>
          </a>

          <a className="bk-nav-link" href="#blogs">Blogs</a>
          <a className="bk-nav-link" href="#about">About Us</a>
        </div>

        <button
          className={`bk-hamburger ${open ? 'open' : ''}`}
          aria-label="Toggle menu"
          onClick={toggle}
        >
          <span />
          <span />
          <span />
        </button>

        <button className="bk-signin" aria-label="Sign in">
          <span className="bk-signin-text">SIGN IN</span>
          <span className="bk-avatar">
            <img src={avatar} alt="avatar" />
          </span>
        </button>

        <div className={`bk-mobile-menu ${open ? 'open' : ''}`}>
          <div className={`bk-mobile-group`}>
            <button
              className="bk-mobile-toggle"
              aria-expanded={mobileOpenDropdown === 'products'}
              onClick={() => setMobileOpenDropdown((p) => (p === 'products' ? null : 'products'))}
            >
              <span>Products</span>
              <span className="bk-mobile-arrow" aria-hidden="true">▾</span>
            </button>
            <div className={`bk-mobile-submenu ${mobileOpenDropdown === 'products' ? 'open' : ''}`}>
              <a className="bk-mobile-link" href="#product-a" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Product A</a>
              <a className="bk-mobile-link" href="#product-b" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Product B</a>
              <a className="bk-mobile-link" href="#product-c" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Product C</a>
            </div>
          </div>

          <div className={`bk-mobile-group`}>
            <button
              className="bk-mobile-toggle"
              aria-expanded={mobileOpenDropdown === 'tools'}
              onClick={() => setMobileOpenDropdown((p) => (p === 'tools' ? null : 'tools'))}
            >
              <span>Tools</span>
              <span className="bk-mobile-arrow" aria-hidden="true">▾</span>
            </button>
            <div className={`bk-mobile-submenu ${mobileOpenDropdown === 'tools' ? 'open' : ''}`}>
              <a className="bk-mobile-link" href="#tool-x" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Tool X</a>
              <a className="bk-mobile-link" href="#tool-y" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Tool Y</a>
              <a className="bk-mobile-link" href="#tool-z" onClick={() => { setOpen(false); setMobileOpenDropdown(null); }}>Tool Z</a>
            </div>
          </div>

          <a className="bk-mobile-link" href="#blogs" onClick={() => setOpen(false)}>Blogs</a>
          <a className="bk-mobile-link" href="#about" onClick={() => setOpen(false)}>About Us</a>
        </div>
      </nav>
    </header>
  )
}
