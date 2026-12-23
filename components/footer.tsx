import Link from 'next/link'
import { ArrowUpRight, Compass, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 rounded-3xl bg-slate-950 p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Travel smarter</p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Useful travel updates, occasionally.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Get destination ideas and service updates from TravelOTA.</p>
          </div>
          <div className="flex w-full gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 lg:w-[420px]">
            <Input type="email" aria-label="Email address" placeholder="Your email address" className="h-11 min-w-0 border-0 bg-transparent text-white placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-teal-300" />
            <Button className="h-11 shrink-0 rounded-xl bg-teal-500 px-5 font-bold text-white hover:bg-teal-400">Subscribe</Button>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="TravelOTA home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Compass size={21} strokeWidth={2.5} /></span>
              <span className="text-xl font-extrabold tracking-tight">Travel<span className="text-primary">OTA</span></span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">Plan the details of your trip in one place, from visa support to thoughtfully selected tours.</p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Explore</h3>
            <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              <li><Link href="/#services" className="transition-colors hover:text-primary">Flight services</Link></li>
              <li><Link href="/#services" className="transition-colors hover:text-primary">Visa services</Link></li>
              <li><Link href="/#services" className="transition-colors hover:text-primary">Tour packages</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Your account</h3>
            <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              <li><Link href="/auth/login" className="transition-colors hover:text-primary">Log in</Link></li>
              <li><Link href="/auth/sign-up" className="transition-colors hover:text-primary">Create an account</Link></li>
              <li><Link href="/dashboard/applications" className="transition-colors hover:text-primary">My applications</Link></li>
              <li><a href="mailto:support@travelota.com" className="inline-flex items-center gap-2 transition-colors hover:text-primary"><Mail size={14} /> Contact support</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 py-6 text-xs text-slate-500 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} TravelOTA. All rights reserved.</p>
          <Link href="/#services" className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-primary">Start planning <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </footer>
  )
}
