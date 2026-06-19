'use client'

export default function AnimatedOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Large blue orb — top left */}
      <div
        className="orb orb-blue"
        style={{
          width: '500px',
          height: '500px',
          top: '-10%',
          left: '-5%',
          animationDelay: '0s',
          animationDuration: '8s',
        }}
      />
      {/* Teal orb — center right */}
      <div
        className="orb orb-teal"
        style={{
          width: '400px',
          height: '400px',
          top: '30%',
          right: '-8%',
          animationDelay: '2s',
          animationDuration: '10s',
        }}
      />
      {/* Purple orb — bottom left */}
      <div
        className="orb orb-purple"
        style={{
          width: '350px',
          height: '350px',
          bottom: '5%',
          left: '15%',
          animationDelay: '4s',
          animationDuration: '12s',
        }}
      />
      {/* Small blue orb — mid */}
      <div
        className="orb orb-blue"
        style={{
          width: '200px',
          height: '200px',
          top: '60%',
          left: '50%',
          opacity: 0.2,
          animationDelay: '1s',
          animationDuration: '9s',
          animation: 'orbFloatReverse 9s ease-in-out infinite',
        }}
      />
      {/* Small teal orb — top right */}
      <div
        className="orb orb-teal"
        style={{
          width: '250px',
          height: '250px',
          top: '10%',
          right: '25%',
          opacity: 0.2,
          animationDelay: '3s',
          animationDuration: '11s',
        }}
      />
    </div>
  )
}
