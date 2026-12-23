'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeroSection } from '@/components/hero-section'
import { FlightSearch } from '@/components/flight-search'
import { VisaSearch } from '@/components/visa-search'
import { TourPackageSearch } from '@/components/tour-package-search'
import { TravelDiscovery } from '@/components/travel-discovery'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function Home() {
  const [activeTab, setActiveTab] = useState('visa')

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 dark:bg-slate-950">
      {/* 1. Hero Section */}
      <HeroSection />
      
      {/* 2. Main Search Area - Floating over Hero */}
      <div id="services" className="relative z-30 mx-auto -mt-24 w-full max-w-7xl scroll-mt-24 px-4 sm:-mt-28 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_80px_-32px_rgba(15,23,42,0.28)] dark:border-slate-800 dark:bg-slate-900 sm:rounded-[2rem]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            
            {/* Navigation Header */}
            <div className="flex justify-center border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
              <TabsList className="grid h-[68px] w-full max-w-md grid-cols-3 gap-1 bg-transparent px-2 sm:h-[76px] sm:gap-2 sm:px-3">
                {['flight', 'visa', 'tour'].map((tab) => (
                  <TabsTrigger 
                    key={tab}
                    value={tab} 
                    className="relative h-full min-w-0 rounded-none border-b-2 border-transparent px-1 text-xs font-bold uppercase tracking-[0.08em] transition-all data-[state=active]:border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent sm:px-2 sm:text-sm sm:tracking-[0.16em]"
                  >
                    {tab === 'flight' && 'Flights'}
                    {tab === 'visa' && 'Visa'}
                    {tab === 'tour' && 'Packages'}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Dynamic Content Container */}
            <motion.div 
              layout 
              transition={{ type: "spring", duration: 0.6, bounce: 0 }}
              className="p-4 sm:p-8 lg:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <TabsContent value="flight" className="mt-0 outline-none">
                    <FlightSearch />
                  </TabsContent>
                  
                  <TabsContent value="visa" className="mt-0 outline-none">
                    <VisaSearch />
                  </TabsContent>
                  
                  <TabsContent value="tour" className="mt-0 outline-none">
                    <TourPackageSearch />
                  </TabsContent>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </Tabs>
        </div>
      </div>

      {/* 3. Modern Bento Grid Features - Separated from Search Area */}
      <section className="relative z-10 px-4 pb-20 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl text-left">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">A smoother way to go</p>
              <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                One trip. <span className="text-slate-400">Fewer things to figure out.</span>
              </h2>
              <p className="text-base leading-7 text-muted-foreground sm:text-lg">
                Get the essentials in place, then spend your energy looking forward to the journey.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Feature Cards */}
            <div className="group flex min-h-[280px] flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-9 md:col-span-2">
              <div className="text-4xl transition-transform group-hover:scale-110">✈️</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Fast-track Processing</h3>
                <p className="text-muted-foreground max-w-sm">
                  Our automated systems ensure your visa applications reach the front of the line instantly.
                </p>
              </div>
            </div>

            <div className="flex min-h-[280px] flex-col justify-between rounded-3xl bg-primary p-7 text-primary-foreground transition-transform hover:scale-[1.01] sm:p-9">
              <div className="text-5xl">🌍</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Global</h3>
                <p className="opacity-80">190+ Countries covered with local support and expertise.</p>
              </div>
            </div>

            <div className="flex min-h-[280px] flex-col justify-between rounded-3xl bg-slate-100 p-7 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 sm:p-9">
              <div className="text-5xl">💎</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">24/7 Support</h3>
                <p className="text-muted-foreground">Human help, whenever you need it. No bots, just travelers helping travelers.</p>
              </div>
            </div>

            <div className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-9 md:col-span-2">
               <div className="max-w-md">
                  <h3 className="text-2xl font-bold mb-2">Curated Experiences</h3>
                  <p className="text-muted-foreground">Hand-picked tour packages that focus on local authenticity over tourist traps.</p>
               </div>
               <div className="hidden sm:block text-7xl grayscale opacity-10 group-hover:opacity-30 transition-opacity">🗺️</div>
            </div>
          </div>
        </div>
      </section>
      <TravelDiscovery onSelectService={(service) => {
        setActiveTab(service)
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }} />
    </main>
  )
}
