"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X, Stethoscope, Smartphone, Network, Home, Grid, Sun, Moon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"

const LINKS = [
  { href: '/', icon: Home, label: 'Landing Page' },
  { href: '/doctor', icon: Stethoscope, label: 'Doctor Interface' },
  { href: '/patient', icon: Smartphone, label: 'Patient Mobile' },
  { href: '/memory-graph', icon: Network, label: 'Digital Twin Graph' },
]

export function NavigationFab() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => { setMounted(true) }, [])

  const isDark = resolvedTheme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  const fab = (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2147483647, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col gap-3"
          >
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="flex items-center gap-3 pr-3 pl-4 py-2 text-right rounded-full shadow-lg backdrop-blur-md border bg-background/90 text-foreground border-border hover:bg-muted transition-colors"
            >
              <span className="text-sm font-medium whitespace-nowrap">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </span>
              <div className="p-1.5 rounded-full bg-primary/20 text-primary">
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </div>
            </motion.button>

            {LINKS.map(link => {
              const isActive = pathname === link.href
              return (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-3 pr-3 pl-4 py-2 text-right rounded-full shadow-lg backdrop-blur-md border transition-colors ${isActive ? 'bg-primary text-primary-foreground border-primary' : 'bg-background/90 text-foreground border-border hover:bg-muted'}`}
                  >
                    <span className="text-sm font-medium whitespace-nowrap">{link.label}</span>
                    <div className={`p-1.5 rounded-full ${isActive ? 'bg-black/20' : 'bg-primary/20 text-primary'}`}>
                      <link.icon className="h-4 w-4" />
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_rgba(100,50,255,0.4)] border border-primary/20 flex items-center justify-center hover:bg-primary/90 transition-colors"
      >
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          {isOpen ? <X className="h-6 w-6" /> : <Grid className="h-6 w-6" />}
        </motion.div>
      </motion.button>
    </div>
  )

  if (!mounted) return null
  return createPortal(fab, document.body)
}
