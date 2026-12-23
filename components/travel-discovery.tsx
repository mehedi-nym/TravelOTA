'use client'

import { ArrowRight, Backpack, Compass, FileCheck2, Globe2, Luggage, Map } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

type Service = 'flight' | 'visa' | 'tour'

const journeys = [
  { title: 'City escapes', region: 'Urban adventures', description: 'Explore lively neighborhoods, food markets and skyline views.', icon: Map, color: 'from-slate-900 to-teal-700' },
  { title: 'Island breaks', region: 'Coastal travel', description: 'Slow down with beaches, ocean views and time to unwind.', icon: Compass, color: 'from-cyan-900 to-teal-500' },
  { title: 'Nature trails', region: 'Outdoor journeys', description: 'Discover mountain paths, green valleys and open landscapes.', icon: Backpack, color: 'from-emerald-950 to-emerald-600' },
]

const steps = [
  { title: 'Explore your options', text: 'Choose a destination and browse available travel services.', icon: Globe2 },
  { title: 'Prepare your documents', text: 'Review visa requirements and gather the details for your application.', icon: FileCheck2 },
  { title: 'Plan your journey', text: 'Compare tour itineraries and keep your bookings in your account.', icon: Luggage },
]

const questions = [
  { q: 'How do I find visa options?', a: 'Open the Visa tab, select your destination and choose Explore Options. Available visa plans will appear below the search bar.' },
  { q: 'Where can I see my applications and bookings?', a: 'Log in and open My Applications or My Bookings from your account menu.' },
  { q: 'How do I explore tour packages?', a: 'Choose Packages, select a destination and select View Packages to see the available itineraries.' },
]

export function TravelDiscovery({ onSelectService }: { onSelectService: (service: Service) => void }) {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Travel inspiration</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your kind of getaway</h2>
          <p className="mt-3 text-muted-foreground">Start with the experience you want, then explore tour packages by destination.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {journeys.map(({ title, region, description, icon: Icon, color }) => (
            <article key={title} className={`flex min-h-64 flex-col rounded-3xl bg-gradient-to-br ${color} p-7 text-white shadow-sm`}>
              <Icon className="mb-8 h-9 w-9 text-white/80" strokeWidth={1.6} />
              <p className="text-xs font-bold uppercase tracking-widest text-white/70">{region}</p>
              <h3 className="mt-2 text-2xl font-bold">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-white/85">{description}</p>
              <button onClick={() => onSelectService('tour')} className="mt-5 inline-flex items-center gap-2 self-start text-sm font-bold hover:underline">Explore packages <ArrowRight size={16} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Travel checklist</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From idea to itinerary</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {steps.map(({ title, text, icon: Icon }, index) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
                <div className="mb-5 flex items-center justify-between text-primary"><Icon size={25} /><span className="text-sm font-bold">0{index + 1}</span></div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6">
        <div className="mb-7"><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Helpful answers</p><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Travel questions</h2></div>
        <Accordion type="single" collapsible className="rounded-2xl border border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
          {questions.map(({ q, a }, index) => <AccordionItem key={q} value={`question-${index}`}><AccordionTrigger className="text-left font-semibold">{q}</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </section>
    </>
  )
}
