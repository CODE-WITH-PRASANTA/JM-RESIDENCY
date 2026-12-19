import React from 'react'
import logoImage from '../../assets/JM Residency Logo.webp'
import './PageLoader.css'

const SPOKES = Array.from({ length: 12 }, (_, i) => i * 30)
const BEADS = Array.from({ length: 32 }, (_, i) => i * (360 / 32))

const PageLoader = () => {
  return (
    <div
      className="PageLoader"
      role="status"
      aria-live="polite"
      aria-label="Loading JM Residency"
    >
      {/* Soft saffron sun glow */}
      <div className="PageLoader__sun" aria-hidden="true" />

      {/* Birds drifting across the sky */}
      <svg
        className="PageLoader__bird PageLoader__bird--one"
        viewBox="0 0 24 12"
        aria-hidden="true"
      >
        <path d="M1 8 Q7 1 12 7 Q17 1 23 8" />
      </svg>
      <svg
        className="PageLoader__bird PageLoader__bird--two"
        viewBox="0 0 24 12"
        aria-hidden="true"
      >
        <path d="M1 8 Q7 1 12 7 Q17 1 23 8" />
      </svg>

      {/* Emblem: orbit ring + rotating chakra + static logo circle */}
      <div className="PageLoader__emblem" aria-hidden="true">
        <div className="PageLoader__orbit" />

        <svg className="PageLoader__wheel" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="PageLoaderGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E6B960" />
              <stop offset="50%" stopColor="#B8862B" />
              <stop offset="100%" stopColor="#DDAA4A" />
            </linearGradient>
          </defs>

          {/* Outer rim */}
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="url(#PageLoaderGold)"
            strokeWidth="7"
          />
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="#B8862B"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />

          {/* Beaded ring */}
          {BEADS.map((angle) => (
            <circle
              key={`bead-${angle}`}
              cx="100"
              cy="17"
              r="2"
              fill="url(#PageLoaderGold)"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}

          {/* Spokes with medallions */}
          {SPOKES.map((angle) => (
            <g key={`spoke-${angle}`} transform={`rotate(${angle} 100 100)`}>
              <rect
                x="97.7"
                y="22"
                width="4.6"
                height="19"
                rx="2.3"
                fill="url(#PageLoaderGold)"
              />
              <circle cx="100" cy="31.5" r="4" fill="url(#PageLoaderGold)" />
              <circle cx="100" cy="31.5" r="1.5" fill="#101C3E" />
            </g>
          ))}

          {/* Inner rings that frame the logo circle */}
          <circle
            cx="100"
            cy="100"
            r="51"
            fill="none"
            stroke="url(#PageLoaderGold)"
            strokeWidth="4"
          />
          <circle
            cx="100"
            cy="100"
            r="57"
            fill="none"
            stroke="#B8862B"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
        </svg>

        {/* Logo image inside the circle */}
        <div className="PageLoader__hub">
          <img
            className="PageLoader__image"
            src={logoImage}
            alt="JM Residency Guest House logo"
            decoding="async"
            draggable="false"
          />
        </div>
      </div>

      {/* Brand name */}
      <p className="PageLoader__title">JM Residency</p>

      <div className="PageLoader__tagline">
        <span className="PageLoader__line PageLoader__line--left" />
        <span className="PageLoader__subtitle">Guest House</span>
        <span className="PageLoader__line PageLoader__line--right" />
      </div>

      {/* Progress shimmer */}
      <div className="PageLoader__bar" aria-hidden="true">
        <span className="PageLoader__barFill" />
      </div>

      <span className="PageLoader__sr">Loading, please wait…</span>
    </div>
  )
}

export default PageLoader