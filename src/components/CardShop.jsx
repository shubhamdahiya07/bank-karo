import React, { useEffect, useRef } from 'react'
import arrowLeft from '../assets/arrowLeft.svg'
import arrowRight from '../assets/arrowRight.svg'
import cardTemple from '../assets/cardTemple.png'
import videoClouds from '../assets/video Clouds.mp4'

export default function CardShop() {
  const canvasRef = useRef(null)
  const stars = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const container = canvas.parentElement

    const resizeCanvas = () => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      initStars()
    }

    const initStars = () => {
      stars.current = []
      const numStars = 50
      for (let i = 0; i < numStars; i++) {
        stars.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 0.8 + 0.3,
          baseX: 0,
          baseY: 0
        })
      }
      stars.current.forEach(star => {
        star.baseX = star.x
        star.baseY = star.y
      })
    }

    const lastMousePos = { x: 0, y: 0 }
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const newX = e.clientX - rect.left
      const newY = e.clientY - rect.top
      
      const deltaX = (newX - lastMousePos.x) * 0.5
      const deltaY = (newY - lastMousePos.y) * 0.5
      
      const influenceRadius = 150 
      
      stars.current.forEach(star => {
        const distX = star.x - newX
        const distY = star.y - newY
        const distance = Math.sqrt(distX * distX + distY * distY)
        
        if (distance < influenceRadius) {
          const influence = 1 - (distance / influenceRadius) 
          star.x += deltaX * influence
          star.y += deltaY * influence
        }
      })
      
      lastMousePos.x = newX
      lastMousePos.y = newY
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.current.forEach(star => {
        if (star.x < 0) star.x = canvas.width
        if (star.x > canvas.width) star.x = 0
        if (star.y < 0) star.y = canvas.height
        if (star.y > canvas.height) star.y = 0

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    container.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="bk-card-shop">
      <div className="bk-card-shop-header">
        <img src={arrowLeft} alt="Arrow Left" className="bk-card-shop-arrow bk-card-shop-arrow--desktop" />
        <h2 className="bk-card-shop-heading">The Card Shop</h2>
        <img src={arrowRight} alt="Arrow Right" className="bk-card-shop-arrow bk-card-shop-arrow--desktop" />
      </div>
      <p className="bk-card-shop-subheading">Browse our curated selection of top-rated credit cards, apply with ease, and enjoy exclusive rewards after approval.</p>
      <div className="bk-card-temple-container">
        <video className="bk-cloud-video bk-cloud-video-left" src={videoClouds} autoPlay muted loop playsInline />
        <img src={cardTemple} alt="Card Temple" className="bk-card-temple" />
        <video className="bk-cloud-video bk-cloud-video-right" src={videoClouds} autoPlay muted loop playsInline />
        <canvas ref={canvasRef} className="bk-starfield-canvas" />
      </div>
      <button className="bk-find-best-card-btn">Find The Best Card</button>
    </div>
  )
}
