
import React, { useState, useEffect } from 'react';
import hologramStructure from '../assets/hologramStructure.mp4';
import tataAvatar from '../assets/tataAvatar.png';
import outerVector from '../assets/outerVector.png';
import innerVector from '../assets/innerVector.png';
function Impact() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setActiveIndex(idx => (idx + 1) % 3);
        setFade(false);
      }, 350);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  const testimonial = {
    name: "Mr.Ratan Tata",
    designation: "Chairperson Tata Group",
    avatar: tataAvatar,
    text: '" BankKaro helped me find the perfect credit card that matches my spending on travel. Highly recommend it for personalized credit card options. "'
  };
  return (
    <div className="bk-impact">
      <h2 className="bk-impact-heading">
        See the <span className="bk-impact-highlight">Impact</span> in action
      </h2>
      <div className="bk-impact-content">
        <div className="bk-impact-left">
          <div className={`bk-impact-name bk-impact-fade${fade ? ' bk-impact-fade-active' : ''}`}>{testimonial.name}</div>
          <div className={`bk-impact-designation bk-impact-fade${fade ? ' bk-impact-fade-active' : ''}`}>{testimonial.designation}</div>
          <div className="bk-impact-dots bk-impact-dots-desktop">
            {[0,1,2].map(idx => (
              <span
                key={idx}
                className={`bk-impact-dot${activeIndex === idx ? ' bk-impact-dot-active' : ''}`}
              ></span>
            ))}

          </div>
        </div>
        <div className="bk-hologram-container">
          <video 
            className="bk-hologram-video" 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src={hologramStructure} type="video/mp4" />
          </video>
          <img src={outerVector} alt="Outer Vector" className="bk-outer-vector" />
          <img src={innerVector} alt="Inner Vector" className="bk-inner-vector" />
          <img src={testimonial.avatar} alt={testimonial.name} className={`bk-tata-avatar bk-impact-fade${fade ? ' bk-impact-fade-active' : ''}`} />
        </div>
        <div className="bk-impact-right">
          <p className={`bk-impact-testimonial bk-impact-fade${fade ? ' bk-impact-fade-active' : ''}`}>
            {testimonial.text}
          </p>
        </div>
        <div className="bk-impact-dots bk-impact-dots-mobile">
          {[0,1,2].map(idx => (
            <span
              key={idx}
              className={`bk-impact-dot${activeIndex === idx ? ' bk-impact-dot-active' : ''}`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Impact
