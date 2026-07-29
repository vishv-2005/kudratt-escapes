'use client'

export default function AnimatedOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Top Left Coral Light Pool */}
      <div
        className="orb orb-coral"
        style={{
          width: '500px',
          height: '500px',
          top: '-10%',
          left: '-6%',
          animationDelay: '0s',
          animationDuration: '12s',
        }}
      />
      {/* Center Right Sky Blue Light Pool */}
      <div
        className="orb orb-sky"
        style={{
          width: '450px',
          height: '450px',
          top: '20%',
          right: '-8%',
          animationDelay: '3s',
          animationDuration: '14s',
        }}
      />
      {/* Mid Left Emerald Light Pool */}
      <div
        className="orb orb-emerald"
        style={{
          width: '380px',
          height: '380px',
          top: '55%',
          left: '-4%',
          animationDelay: '5s',
          animationDuration: '16s',
        }}
      />
    </div>
  )
}
