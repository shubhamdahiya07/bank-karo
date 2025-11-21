import React from 'react';
import arrowLeft from '../assets/arrowLeft.svg';
import arrowRight from '../assets/arrowRight.svg';
import cardshophover from '../assets/cardshophover.mp4';
import cardshophover_reverse from '../assets/cardshophover_reverse.mp4';

import bmc_start from '../assets/bmc_start.webm';
import bmc_end from '../assets/bmc_end.webm';
import cg_start from '../assets/cg_start.webm';
import cg_end from '../assets/cg_end.webm';
import personalloan from '../assets/personalloanshover.webm';
import personalloan_reverse from '../assets/personalloanshover_reverse.mp4';

export default function OurProducts() {
  const products = [
    {
      isVideo: true,
      title: 'Union',
      description: 'Browse our curated selection of top-rated credit cards',
      start: cardshophover,
      end: cardshophover_reverse,
    },
    {
      isVideo: true,
      title: 'Fuel',
      description: 'Best Credit Cards for your Fuel Spends',
      start: bmc_end,
      end: bmc_start,
    },
    {
      isVideo: true,
      title: 'Shopping',
      description: 'Best Credit Cards for your Shopping Spends',
      start: cg_end,
      end: cg_start,
    },
    {
      isVideo: true,
      title: 'Loans',
      description: 'Best Personal Loans tailored to your needs. <strong>Coming Soon!</strong>',
      start: personalloan,
      end: personalloan_reverse,
    },
  ];

  const blobsRef = React.useRef({}); 
  const loadedRef = React.useRef({}); 
  React.useEffect(() => {
    let mounted = true;
    const uniqueUrls = Array.from(
      new Set(products.flatMap((p) => (p.isVideo ? [p.start, p.end] : [])))
    );

    const download = async (url) => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch ' + url);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        return blobUrl;
      } catch (err) {
        console.warn('Preload failed for', url, err);
        return null;
      }
    };

    (async () => {
      const results = await Promise.all(uniqueUrls.map((u) => download(u)));

      if (!mounted) {
        results.forEach((b) => b && URL.revokeObjectURL(b));
        return;
      }

      uniqueUrls.forEach((u, i) => {
        const blobUrl = results[i];
        if (blobUrl) {
          blobsRef.current[u] = blobUrl;
          loadedRef.current[u] = true;
          console.info('Preloaded video:', u);
        } else {
          loadedRef.current[u] = false;
        }
      });

      try {
        const firstForward = products.find((p) => p.isVideo)?.start;
        const blob = blobsRef.current[firstForward] || firstForward;
        if (blob) {
          const warm = document.createElement('video');
          warm.muted = true;
          warm.playsInline = true;
          warm.preload = 'auto';
          warm.src = blob;
          warm.load();
          setTimeout(() => {
            warm.src = '';
          }, 1000);
        }
      } catch (e) {
        console.log(e);
        
      }
    })();

    return () => {
      mounted = false;
      Object.values(blobsRef.current).forEach((bUrl) => {
        if (bUrl) URL.revokeObjectURL(bUrl);
      });
      blobsRef.current = {};
    };
  }, []);

const VideoHoverCard = ({ start, end, width = 180, height = 180, posterSrc }) => {
  const videoRef = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const forwardBlob = blobsRef.current[start] || start;

    el.src = forwardBlob;
    el.currentTime = 0;

    const onReady = () => {
      setVisible(true);     
      el.removeEventListener("loadeddata", onReady);
    };

    el.addEventListener("loadeddata", onReady);

    if (el.readyState >= 2) {
      setVisible(true);
    }

    return () => {
      if (el) el.removeEventListener("loadeddata", onReady);
    };
  }, [start]);

  const playClip = async (url) => {
    const el = videoRef.current;
    if (!el) return;

    const blobUrl = blobsRef.current[url] || url;
    el.src = blobUrl;
    el.currentTime = 0;

    try {
      await el.play();
    } catch (err) {
      console.log(err);
      
    }
  };

  const handleMouseEnter = () => playClip(start);
  const handleMouseLeave = () => playClip(end);

  return (
    <div className="bk-product-media" style={{ width, height, position: "relative", overflow: "hidden" }}>
      <img
        src={posterSrc}
        className="bk-product-poster"
        style={{ display: visible ? "none" : "block" }}
        alt=""
      />

      <video
        ref={videoRef}
        muted
        loop={false}
        playsInline
        preload="auto"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "16px",
          opacity: visible ? 1 : 0,
          transition: "opacity 150ms ease"
        }}
      />
    </div>
  );
};



  return (
    <div className="bk-our-products">
      <div className="bk-our-products-header">
        <img src={arrowLeft} alt="Arrow Left" className="bk-products-arrow bk-products-arrow--desktop" />
        <h2 className="bk-our-products-heading">Our Products</h2>
        <img src={arrowRight} alt="Arrow Right" className="bk-products-arrow bk-products-arrow--desktop" />
      </div>

      <div className="bk-products-grid">
        {products.map((product, index) => (
          <div key={index} className="bk-product-card">
            {product.isVideo ? (
              <VideoHoverCard start={product.start} end={product.end} />
            ) : (
              <img src={product.image} alt={product.title} className="bk-product-image" />
            )}
            <h3 className="bk-product-title">{product.title}</h3>
            <p
              className="bk-product-description"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
