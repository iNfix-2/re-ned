import { useEffect, useRef } from 'react';
import useReducedMotion from '../useReducedMotion';

const AIRCRAFT_WIDTH = 1920;
const AIRCRAFT_HEIGHT = 1662;

// Motor centers and blade tips measured against the original aircraft artwork.
const ROTORS = [
  { x: 605, y: 269, tips: [[748, 147], [475, 382]], radius: 193 },
  { x: 1281, y: 269, tips: [[1162, 143], [1407, 382]], radius: 193 },
  { x: 551, y: 974, tips: [[440, 838], [668, 1138]], radius: 206 },
  { x: 1335, y: 974, tips: [[1498, 841], [1166, 1089]], radius: 216 },
  { x: 943, y: 1530, tips: [[814, 1494], [1105, 1606]], radius: 172 },
];

function bladeShape(rotor) {
  const shape = new Path2D();
  for (const [tipX, tipY] of rotor.tips) {
    const dx = tipX - rotor.x;
    const dy = tipY - rotor.y;
    const length = Math.hypot(dx, dy);
    const alongX = dx / length;
    const alongY = dy / length;
    const acrossX = -alongY;
    const acrossY = alongX;
    shape.moveTo(alongX * 12 + acrossX * 20, alongY * 12 + acrossY * 20);
    shape.lineTo(alongX * length * .42 + acrossX * 48, alongY * length * .42 + acrossY * 48);
    shape.lineTo(alongX * length * .78 + acrossX * 38, alongY * length * .78 + acrossY * 38);
    shape.lineTo(alongX * (length + 13) + acrossX * 15, alongY * (length + 13) + acrossY * 15);
    shape.lineTo(alongX * (length + 13) - acrossX * 15, alongY * (length + 13) - acrossY * 15);
    shape.lineTo(alongX * length * .78 - acrossX * 38, alongY * length * .78 - acrossY * 38);
    shape.lineTo(alongX * length * .42 - acrossX * 48, alongY * length * .42 - acrossY * 48);
    shape.lineTo(alongX * 12 - acrossX * 20, alongY * 12 - acrossY * 20);
    shape.closePath();
  }
  return shape;
}

export default function HorizonHero() {
  const track = useRef(null);
  const aircraft = useRef(null);
  const canvas = useRef(null);
  const rotorProgress = useRef(0);
  const drawAtProgress = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const image = aircraft.current;
    const output = canvas.current;
    const context = output.getContext('2d');
    let cancelled = false;

    async function prepare() {
      try {
        await image.decode();
      } catch {
        return;
      }
      if (cancelled) return;
      output.width = AIRCRAFT_WIDTH;
      output.height = AIRCRAFT_HEIGHT;

      const base = document.createElement('canvas');
      base.width = AIRCRAFT_WIDTH;
      base.height = AIRCRAFT_HEIGHT;
      const baseContext = base.getContext('2d');
      baseContext.drawImage(image, 0, 0);

      const sprites = ROTORS.map((rotor) => {
        const size = rotor.radius * 2;
        const sprite = document.createElement('canvas');
        sprite.width = size;
        sprite.height = size;
        const spriteContext = sprite.getContext('2d');
        spriteContext.translate(rotor.radius, rotor.radius);
        const shape = bladeShape(rotor);
        spriteContext.clip(shape);
        spriteContext.drawImage(image, -rotor.x, -rotor.y);
        baseContext.save();
        baseContext.translate(rotor.x, rotor.y);
        baseContext.globalCompositeOperation = 'destination-out';
        baseContext.fill(shape);
        baseContext.restore();
        return sprite;
      });

      function draw(progress) {
        context.clearRect(0, 0, AIRCRAFT_WIDTH, AIRCRAFT_HEIGHT);
        context.drawImage(base, 0, 0);
        ROTORS.forEach((rotor, index) => {
          context.save();
          context.translate(rotor.x, rotor.y);
          context.rotate(progress * Math.PI * 28 * (index % 2 ? -1 : 1));
          context.drawImage(sprites[index], -rotor.radius, -rotor.radius);
          context.restore();

          // The motor housing stays fixed while the blades turn around it.
          context.save();
          context.beginPath();
          context.arc(rotor.x, rotor.y, 28, 0, Math.PI * 2);
          context.clip();
          context.drawImage(image, 0, 0);
          context.restore();
        });
      }
      drawAtProgress.current = draw;
      draw(rotorProgress.current);
      output.style.opacity = '1';
      image.parentElement.classList.add('has-rotors');
    }
    prepare();
    return () => {
      cancelled = true;
      drawAtProgress.current = null;
      image.parentElement?.classList.remove('has-rotors');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const section = track.current;
    let frame = 0;
    function update() {
      frame = 0;
      const distance = section.offsetHeight - section.firstElementChild.offsetHeight;
      const bounds = section.getBoundingClientRect();
      const visibleTravel = Math.max(0, Math.min(bounds.height, -bounds.top));
      const scroll = Math.min(distance, visibleTravel);
      section.style.setProperty('--travel', scroll + 'px');
      const progress = distance ? scroll / distance : 0;
      section.style.setProperty('--progress', progress);
      // The sticky stage releases before the last of the aircraft scrolls away.
      const nextRotorProgress = visibleTravel / (distance || bounds.height || 1);
      if (nextRotorProgress !== rotorProgress.current) {
        rotorProgress.current = nextRotorProgress;
        drawAtProgress.current?.(nextRotorProgress);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  return (
    <section ref={track} className="horizon-hero" aria-label="Nethawk Solutions introduction">
      <div className="horizon-stage">
        <picture className="horizon-backdrop">
          <source media="(max-aspect-ratio: 7/5)" srcSet="/assets/home-intro/securing-africa-portrait.jpg" />
          <img src="/assets/home-intro/new-home-hero-bg.jpg" alt="See it. Reach it. Stop it. The answer lies beyond the horizon." fetchPriority="high" />
        </picture>
        <div className="horizon-aircraft" aria-hidden="true">
          <img ref={aircraft} src="/assets/home-intro/home-hero-uav.png" alt="" width="1920" height="1662" />
          {!reducedMotion && <canvas ref={canvas} className="horizon-rotors" />}
        </div>
      </div>
    </section>
  );
}
