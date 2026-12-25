'use client'

import { useEffect, useState } from 'react'
import { Check, ChevronDown, MapPin } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const destinations = [
  { id: 'tokyo', city: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=2200&q=85' },
  { id: 'istanbul', city: 'Istanbul', country: 'Turkey', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=2200&q=85' },
  { id: 'zurich', city: 'Zurich', country: 'Switzerland', image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=2200&q=85' },
]

export function HeroSection() {
  const [active, setActive] = useState(destinations[0])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive(current => {
        const index = destinations.findIndex(destination => destination.id === current.id)
        return destinations[(index + 1) % destinations.length]
      })
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-[#102b30] text-white">
      {destinations.map(destination => (
        <div key={destination.id} aria-hidden="true"
          className={`absolute inset-0 -z-20 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out motion-reduce:transition-none ${active.id === destination.id ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url("${destination.image}")` }} />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071d22]/95 via-[#071d22]/70 to-[#071d22]/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071d22]/90 via-transparent to-[#071d22]/15" />

      <div className="mx-auto flex min-h-[490px] max-w-7xl flex-col justify-between px-5 pb-28 pt-12 sm:min-h-[520px] sm:px-8 sm:pb-32 lg:px-12 lg:pt-16">
        <div className="flex flex-1 flex-col justify-center gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Travel <span className="italic text-[#b6ebdb]">further.</span>
          </h1>
        </div>

        <div className="w-fit rounded-2xl border border-white/25 bg-[#071d22]/70 px-4 py-3 shadow-lg backdrop-blur-md">
          <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b6ebdb]">
            <MapPin size={13} /> Destination preview
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="flex w-full items-center justify-between gap-5 rounded-md text-left text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#b6ebdb]">
                {active.city}, {active.country} <ChevronDown size={16} className="text-[#b6ebdb]" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="min-w-[var(--radix-dropdown-menu-trigger-width)] rounded-xl border border-teal-100/20 bg-[#102b30] p-1.5 text-white shadow-xl">
              {destinations.map(destination => (
                <DropdownMenuItem key={destination.id} onSelect={() => setActive(destination)}
                  className="flex cursor-pointer justify-between gap-4 rounded-lg px-3 py-2.5 text-sm text-white focus:bg-[#21474a] focus:text-white">
                  {destination.city}, {destination.country}
                  {active.id === destination.id && <Check size={15} className="text-[#b6ebdb]" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        </div>
      </div>
    </section>
  )
}
