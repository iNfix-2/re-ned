const partners = [
  { name: 'Nigeria Police', image: '/assets/partner-logos/police-logo.png' },
  { name: 'Defence Industries Corporation of Nigeria', image: '/assets/partner-logos/dicon-logo.png' },
  { name: 'Transmission Company of Nigeria', image: '/assets/partner-logos/tcn-logo-1.png' },
  { name: 'Office of the National Security Adviser', image: '/assets/partner-logos/onsa-logo.png' },
  { name: 'Nigerian Army', image: '/assets/partner-logos/nigerian-army-logo.png' },
  { name: 'Nigerian Civil Aviation Authority', image: '/academy/assets/images/certs/ncaa.png', round: true },
  { name: 'VODI Group', image: '/assets/partner-logos/vodi-logo.png' },
  { name: 'Castor Vali', image: '/assets/partner-logos/castor-vali.png', wide: true },
];

export default function PartnerCarousel() {
  const carouselRef = useRef(null);
  const unitRef = useRef(null);
  const [copies, setCopies] = useState(3);

  useLayoutEffect(() => {
    const carousel = carouselRef.current;
    const unit = unitRef.current;
    const resize = () => {
      const unitWidth = unit.offsetWidth;
      if (!unitWidth) return;
      const needed = Math.ceil(carousel.clientWidth / unitWidth) + 1;
      setCopies(needed);
      carousel.style.setProperty('--partner-duration', `${Math.round(needed * unitWidth / 45)}s`);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(carousel);
    observer.observe(unit);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={carouselRef} className="partner-carousel" aria-label="Strategic partners">
      <div className="partner-carousel__track">
        {[false, true].map((duplicate) => (
          <div className="partner-carousel__group" key={String(duplicate)} aria-hidden={duplicate}>
            {Array.from({ length: copies }, (_, copy) => (
              <div
                className="partner-carousel__unit"
                key={copy}
                ref={!duplicate && copy === 0 ? unitRef : undefined}
                aria-hidden={duplicate || copy > 0}
              >
                {partners.map(({ name, image, round, wide }) => (
                  <div className="partner-carousel__item" key={name}>
                    <img
                      className={`partner-carousel__logo${round ? ' partner-carousel__logo--round' : ''}${wide ? ' partner-carousel__logo--wide' : ''}`}
                      src={image}
                      alt={duplicate || copy > 0 ? '' : name}
                      loading="eager"
                    />
                    <span className="partner-carousel__star" aria-hidden="true" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
import { useLayoutEffect, useRef, useState } from 'react';

