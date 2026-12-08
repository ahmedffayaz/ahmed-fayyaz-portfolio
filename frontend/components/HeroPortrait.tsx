"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type HeroPortraitProps = {
  alt: string;
  priority?: boolean;
  src: string;
};

type PortraitParticle = {
  scatterX: number;
  scatterY: number;
  imageX: number;
  imageY: number;
  radius: number;
  color: string;
  accent: boolean;
  swirl: number;
  phase: number;
};

export function HeroPortrait({ alt, priority = false, src }: HeroPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
        setIsInView(visible);
        if (!visible) {
          setIsAnimating(false);
          setHasRevealed(false);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !isImageLoaded || hasRevealed) return;

    const canvas = canvasRef.current;
    if (!canvas) {
      setHasRevealed(true);
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      setHasRevealed(true);
      return;
    }

    let cancelled = false;
    let animationFrame = 0;
    const portrait = new window.Image();

    portrait.onload = () => {
      if (cancelled) return;

      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) {
        setHasRevealed(true);
        return;
      }

      const density = Math.min(window.devicePixelRatio || 1, 2);
      const width = bounds.width;
      const height = bounds.height;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);

      const sampleSize = 240;
      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = sampleSize;
      sampleCanvas.height = sampleSize;
      const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) {
        setHasRevealed(true);
        return;
      }

      let pixels: Uint8ClampedArray;
      try {
        sampleContext.drawImage(portrait, 0, 0, sampleSize, sampleSize);
        pixels = sampleContext.getImageData(0, 0, sampleSize, sampleSize).data;
      } catch {
        setHasRevealed(true);
        return;
      }
      const scaleX = width / sampleSize;
      const scaleY = height / sampleSize;
      const step = 3;
      const particles: PortraitParticle[] = [];

      for (let y = 0; y < sampleSize; y += step) {
        for (let x = 0; x < sampleSize; x += step) {
          const pixelIndex = (y * sampleSize + x) * 4;
          if (pixels[pixelIndex + 3] < 24 || Math.random() > 0.94) continue;

          const angle = Math.random() * Math.PI * 2;
          const distance = Math.max(width, height) * (0.3 + Math.random() * 0.7);
          particles.push({
            scatterX: x * scaleX + Math.cos(angle) * distance,
            scatterY: y * scaleY + Math.sin(angle) * distance,
            imageX: (x + step / 2) * scaleX,
            imageY: (y + step / 2) * scaleY,
            radius: (0.72 + Math.random() * 0.72) * Math.min(scaleX, scaleY),
            color: `rgb(${pixels[pixelIndex]} ${pixels[pixelIndex + 1]} ${pixels[pixelIndex + 2]})`,
            accent: Math.random() > 0.988,
            swirl: (Math.random() - 0.5) * 28 * Math.min(scaleX, scaleY),
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      const drawAssembly = () => {
        const startTime = performance.now();
        const duration = 2300;

        const drawFrame = (now: number) => {
          if (cancelled) return;
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
          context.clearRect(0, 0, width, height);

          for (const particle of particles) {
            const x = particle.scatterX + (particle.imageX - particle.scatterX) * eased
              + Math.sin(progress * Math.PI * 2 + particle.phase) * particle.swirl * (1 - eased);
            const y = particle.scatterY + (particle.imageY - particle.scatterY) * eased
              + Math.cos(progress * Math.PI * 2 + particle.phase) * particle.swirl * (1 - eased);
            const entrance = Math.min(1, Math.max(0, progress * 2.2));
            const settle = Math.min(1, Math.max(0, (1 - progress) * 7));
            context.globalAlpha = entrance * settle;
            context.fillStyle = particle.accent ? "#a8b5ff" : particle.color;
            context.shadowColor = particle.accent ? "rgb(168 181 255 / 0.75)" : "transparent";
            context.shadowBlur = particle.accent ? 7 : 0;

            if (progress < 0.78) {
              context.strokeStyle = particle.accent ? "rgb(168 181 255 / 0.55)" : particle.color;
              context.lineWidth = Math.max(0.5, particle.radius * 0.55);
              context.beginPath();
              context.moveTo(x, y);
              context.lineTo(
                x + (particle.imageX - particle.scatterX) * 0.025,
                y + (particle.imageY - particle.scatterY) * 0.025,
              );
              context.stroke();
            }

            context.beginPath();
            context.arc(x, y, particle.accent ? particle.radius * 1.25 : particle.radius, 0, Math.PI * 2);
            context.fill();
          }

          context.globalAlpha = 1;
          context.shadowBlur = 0;
          if (progress >= 1) {
            context.clearRect(0, 0, width, height);
            setHasRevealed(true);
            setIsAnimating(false);
            return;
          }
          animationFrame = window.requestAnimationFrame(drawFrame);
        };

        animationFrame = window.requestAnimationFrame(drawFrame);
      };

      setIsAnimating(true);
      drawAssembly();
    };
    portrait.onerror = () => {
      if (!cancelled) setHasRevealed(true);
    };
    portrait.src = src;

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      portrait.onload = null;
      portrait.onerror = null;
    };
  }, [hasRevealed, isImageLoaded, isInView, src]);

  return (
    <div className="hero-portrait-frame relative mx-auto max-w-[390px]" ref={frameRef}>
      <div className="relative aspect-square overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#9ba3a8] shadow-[0_35px_90px_rgba(18,20,22,0.3)]">
        <Image
          alt={alt}
          className={`hero-portrait-image object-cover object-center${hasRevealed ? "" : " is-hidden"}`}
          fill
          onError={() => setHasRevealed(true)}
          onLoad={() => setIsImageLoaded(true)}
          priority={priority}
          quality={75}
          sizes="(max-width: 640px) 240px, 270px"
          src={src}
        />
        <canvas
          aria-hidden="true"
          className={`hero-portrait-particles${isAnimating ? " is-active" : ""}`}
          ref={canvasRef}
        />
      </div>
    </div>
  );
}
