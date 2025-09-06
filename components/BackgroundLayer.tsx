export function BackgroundLayer() {
  return (
    <>
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          margin: 0,
          padding: 0,
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: -1
        }}
      >
        <source src="/homeBg.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ 
            backgroundImage: "url('/background.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
      </video>
      
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundColor: '#8fb9e0',
          mixBlendMode: 'overlay',
          zIndex: 0
        }}
      />
    </>
  )
}