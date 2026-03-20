'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Ear, EyeOff, Sparkles, ArrowRight } from 'lucide-react'
import StarField from '@/components/StarField'

export default function OnboardingPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [step, setStep] = useState(1)
  const [isBlind, setIsBlind] = useState<boolean | null>(null)

  const handleNext = () => {
    if (name.trim()) setStep(2)
  }

  const selectMode = (mode: 'blind' | 'deaf') => {
    localStorage.setItem('userName', name)
    localStorage.setItem('userMode', mode)
    router.push(`/${mode}`)
  }

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
      <StarField />
      
      <div className="z-10 w-full max-w-xl">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card p-8 md:p-12 flex flex-col items-center text-center space-y-8"
            >
              <div className="space-y-2">
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl"
                >
                  <Sparkles className="text-white w-10 h-10" />
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                  Welcome to <span className="gradient-text-animated">BetterLearn</span>
                </h1>
                <p className="text-text-muted text-lg max-w-sm mx-auto">
                  An AI-powered learning journey tailored specifically for you.
                </p>
              </div>

              <div className="w-full space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                    placeholder="Enter your name..."
                    className="input-field py-5 px-6 text-center focus:text-left transition-all duration-300"
                    aria-label="Your Name"
                    autoFocus
                  />
                </div>
                <button
                  onClick={handleNext}
                  disabled={!name.trim()}
                  className="btn-primary w-full py-5 text-xl flex items-center justify-center gap-2 group disabled:opacity-50 disabled:translate-y-0"
                >
                  Get Started
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card p-8 md:p-12 flex flex-col items-center text-center space-y-10"
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Hello, {name}!</h2>
                <p className="text-text-muted text-lg">Help us customize your experience.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <button
                  onClick={() => selectMode('blind')}
                  className="group relative flex flex-col items-center p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 text-center space-y-4 overflow-hidden"
                  aria-label="I am Blind mode"
                >
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <EyeOff className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">I am Blind</h3>
                    <p className="text-sm text-text-muted">Voice-first learning experience with AI.</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform" />
                </button>

                <button
                  onClick={() => selectMode('deaf')}
                  className="group relative flex flex-col items-center p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 text-center space-y-4 overflow-hidden"
                  aria-label="I am Deaf mode"
                >
                  <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                    <Ear className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">I am Deaf</h3>
                    <p className="text-sm text-text-muted">Visual-first learning with text and icons.</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform" />
                </button>
              </div>

              <button 
                onClick={() => setStep(1)}
                className="text-text-muted hover:text-white transition-colors text-sm underline underline-offset-4"
              >
                Go back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted/30 text-xs font-mono tracking-widest uppercase">
        Next-Gen Accessibility Platform
      </div>
    </main>
  )
}
