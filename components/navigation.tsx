'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Compass } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface User {
  id: string
  email: string
  user_metadata?: {
    first_name?: string
    last_name?: string
  }
}

export function Navigation() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const supabase = createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()
        setUser(user as User | null)
      } catch (error) {
        console.error('[v0] Error checking user:', error)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [])

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      setUser(null)
      router.push('/')
    } catch (error) {
      console.error('[v0] Logout error:', error)
    }
  }

  const displayName = user?.user_metadata?.first_name
    ? `${user.user_metadata.first_name} ${user.user_metadata.last_name || ''}`
    : user?.email?.split('@')[0]

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="TravelOTA home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-rotate-6">
              <Compass size={21} strokeWidth={2.5} />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">Travel<span className="text-primary">OTA</span></span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/#services" className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary dark:text-slate-300">Flights</Link>
            <Link href="/#services" className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary dark:text-slate-300">Visa services</Link>
            <Link href="/#services" className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary dark:text-slate-300">Tour packages</Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {loading ? (
              <div className="h-9 w-9" aria-hidden="true" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-10 gap-2 rounded-xl border-slate-200 px-4 font-semibold dark:border-slate-700">
                    {displayName}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/applications">My Applications</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/bookings">My Bookings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login" className="hidden sm:block">
                  <Button variant="ghost" className="h-10 rounded-xl px-4 font-semibold">Log in</Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button className="h-10 rounded-xl px-5 font-bold shadow-sm">Get started</Button>
                </Link>
              </div>
            )}
          </div>
      </div>
    </nav>
  )
}
