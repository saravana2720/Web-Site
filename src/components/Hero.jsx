import React, { useEffect, useRef, useState } from "react";
import BlurText from "./BlurText";
import "./Hero.css";

const Hero = () => {
  const [textVisible, setTextVisible] = useState(false);
  const canvasRef = useRef(null);
  const animationId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    let stars = [];
    const STAR_COUNT = 220;

    const createStar = (w, h) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random(),
      r: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 0.4 + 0.15,
    });

    const resize = () => {
      const { width, height } = canvas.parentElement.getBoundingClientRect();
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      if (!stars.length) {
        stars = Array.from({ length: STAR_COUNT }, () => createStar(width, height));
      } else {
        // Reposition stars on resize
        stars.forEach((s) => {
          s.x = Math.random() * width;
          s.y = Math.random() * height;
        });
      }
    };

    let t = 0;

    const animate = () => {
      t += 0.0025;
      const { width, height } = canvas.getBoundingClientRect();

      ctx.clearRect(0, 0, width, height);

      // Space base
      ctx.fillStyle = "#02020b";
      ctx.fillRect(0, 0, width, height);

      // Galaxy glow
      const glow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        50,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      glow.addColorStop(0, "rgba(80,90,200,0.12)");
      glow.addColorStop(0.4, "rgba(30,40,120,0.08)");
      glow.addColorStop(1, "rgba(0,0,0,0.95)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Stars
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(Math.sin(t) * 0.02);
      ctx.translate(-width / 2, -height / 2);

      for (const s of stars) {
        s.y -= s.speed * (0.5 + s.z);
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.4 + s.z})`;
        ctx.fill();
      }
      ctx.restore();

      animationId.current = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    const timer = setTimeout(() => setTextVisible(true), 600);

    return () => {
      cancelAnimationFrame(animationId.current);
      window.removeEventListener("resize", resize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="home"
      className="hero relative pt-[80px] md:pt-[80px] min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
        style={{ zIndex: 0 }}
      />

      {/* Overlay Content */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <div className="hero-content text-center px-6 md:px-0 max-w-3xl">
          {textVisible && (
            <>
              <BlurText
                text="Where Intelligence Meets Innovation"
                animateBy="words"
                direction="left"
                stepDuration={0.6}
                className="hero-title text-4xl md:text-6xl font-bold text-white mb-4"
              />

              <BlurText
                text="Engineering intelligent digital solutions for the modern world."
                animateBy="words"
                direction="left"
                stepDuration={0.55}
                delay={300}
                className="hero-subtitle text-lg md:text-2xl text-gray-200"
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
