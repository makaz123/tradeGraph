import React, { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 80;
const PARTICLE_COLOR = 'rgba(0, 174, 255, 0.14)';
const LINE_COLOR = 'rgba(38, 201, 255, 0.2)';
const MAX_DISTANCE = 120;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  // Resize canvas to window
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    function initParticles() {
      const arr = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        arr.push({
          x: randomBetween(0, canvas.width),
          y: randomBetween(0, canvas.height),
          vx: randomBetween(-0.7, 0.7),
          vy: randomBetween(-0.7, 0.7),
          size: randomBetween(1.5, 3.5),
        });
      }
      particlesRef.current = arr;
    }
    initParticles();

    // Animation loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      // Move and draw particles
      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = PARTICLE_COLOR;
        ctx.fill();
      }

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = LINE_COLOR;
            ctx.lineWidth = 1 - dist / MAX_DISTANCE;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }
    animate();

    // Re-init particles on resize
    window.addEventListener('resize', initParticles);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('resize', initParticles);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none'
      }}
    />
  );
};

export default ParticleCanvas;