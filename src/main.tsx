/* Redesign layer. Import AFTER your index.css:  import './redesign.css';
   Dark surfaces use config.theme.primaryColor, highlights use config.theme.accentColor,
   so changing the theme in the admin portal still recolours everything. */

/* ---------- Marquee strip ---------- */
@keyframes sr-marquee {
  to {
    transform: translateX(-50%);
  }
}
.sr-marquee-track {
  display: flex;
  width: max-content;
  animation: sr-marquee 45s linear infinite;
}
.sr-marquee:hover .sr-marquee-track {
  animation-play-state: paused;
}

/* ---------- 3D spinning logo ---------- */
@keyframes sr-spin3d {
  from {
    transform: perspective(900px) rotateY(0deg);
  }
  to {
    transform: perspective(900px) rotateY(360deg);
  }
}
.sr-spin3d {
  animation: sr-spin3d 14s linear infinite;
  filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.35));
}

/* ---------- Hero glow ---------- */
.sr-hero-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(55% 55% at 88% 8%, color-mix(in srgb, var(--sr-accent) 38%, transparent), transparent 70%),
    radial-gradient(45% 45% at 0% 100%, color-mix(in srgb, var(--sr-accent) 22%, transparent), transparent 70%);
}
.sr-hero-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.07;
  background-image: radial-gradient(#fff 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: linear-gradient(to bottom, #000 30%, transparent 90%);
}

/* ---------- "Get loan" glow button ---------- */
@keyframes sr-sheen {
  0% {
    transform: translateX(-120%) skewX(-20deg);
  }
  60%,
  100% {
    transform: translateX(260%) skewX(-20deg);
  }
}
.sr-glow-btn {
  position: relative;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 10px 30px -8px var(--sr-accent);
}
.sr-glow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 38px -8px var(--sr-accent);
}
.sr-glow-btn::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 38%;
  left: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  animation: sr-sheen 3.6s ease-in-out infinite;
}

/* ---------- Cards ---------- */
.sr-lift {
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.sr-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 22px 44px -22px rgba(15, 23, 42, 0.35);
}
.sr-glass {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

@media (prefers-reduced-motion: reduce) {
  .sr-marquee-track,
  .sr-spin3d,
  .sr-glow-btn::after {
    animation: none;
  }
}
