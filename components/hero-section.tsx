'use client'
import { useEffect, useRef } from "react"

export function HeroSection() {

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.67;
    }
  }, []);

  return (
    <section className="relative h-[440px] w-full overflow-hidden bg-slate-950 text-white sm:h-[500px]">
      {/* 1. The Video Layer */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-50"
      >
        <source src="https://ejjlqsybirqpwrliaute.supabase.co/storage/v1/object/public/resource/cover_vid.mp4" type="video/mp4" />
      </video> 

      {/* 1. The Image Layer 
      <img 
  src="https://ejjlqsybirqpwrliaute.supabase.co/storage/v1/object/public/resource/cover1.jpg" // or .gif
  alt="Travel Background"
  className="absolute inset-0 w-full h-full object-cover z-0 opacity-70"
/> */}

      {/* 2. Gradient Overlay (Ensures text is readable regardless of video brightness) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/20" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/40" />

      {/* Decorative elements (Your original blurs) */}
      <div className="relative z-30 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl pb-10 text-left sm:pb-12">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-100 backdrop-blur-sm">
            Thoughtful travel starts here
          </p>
          <h1 className="mb-5 max-w-2xl text-balance text-4xl font-bold leading-[1.08] tracking-tight drop-shadow-lg sm:text-5xl lg:text-6xl">
            See more of the world. <span className="text-teal-300">We’ll help with the details.</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-100 sm:text-lg">
            Find visa support and local experiences for a trip that feels easier from the very first step.
          </p>
        </div>
      </div>
    </section>
  )
}
