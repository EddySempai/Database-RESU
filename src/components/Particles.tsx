import { useEffect, useState } from 'react';

const Particles = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number; opacity: number }>>([]);

  useEffect(() => {
    // Generate random particles for the ash/spores effect
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 28; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          speed: Math.random() * 0.35 + 0.12,
          opacity: Math.random() * 0.55 + 0.25
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ contain: 'strict' }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-red-600 will-change-transform"
          style={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `float ${10 / p.speed}s linear infinite`,
            animationDelay: `-${(p.id * 0.7) % 10}s`
          }}
        />
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translate3d(0, 0, 0); opacity: 0; }
          10% { opacity: 0.75; }
          90% { opacity: 0.75; }
          100% { transform: translate3d(18vw, -100vh, 0); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Particles;
