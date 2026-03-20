'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Construction, BrainCircuit } from 'lucide-react'
import StarField from '@/components/StarField'
import { useRouter } from 'next/navigation'

export default function DeafModePage() {
  const router = useRouter()
  const [userName, setUserName] = useState('')

  useEffect(() => {
    setUserName(localStorage.getItem('userName') || 'Learner')
  }, [])

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden flex flex-col">
      <StarField />
      
      <div className="absolute top-8 left-8 z-20">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-text-muted hover:text-white transition-all bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 hover:border-white/20"
        >
          <ArrowLeft className="w-4 h-4" />
          Home
        </button>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-2xl text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl"
        >
          <Construction className="text-white w-16 h-16" />
        </motion.div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black">
            Hello, <span className="gradient-text">{userName}</span>!
          </h1>
          <h2 className="text-2xl font-bold text-text-muted">
            Deaf Mode is coming soon.
          </h2>
          <p className="text-lg text-text-muted max-w-md mx-auto">
            We are building a highly visual, sign-language and icon-driven interface for you. Stay tuned!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="card p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Visual Learning</h3>
            <p className="text-sm text-text-muted">AI-generated infographics and visual diagrams for better understanding.</p>
          </div>
          <div className="card p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Coming March 2026</h3>
            <p className="text-sm text-text-muted">Our designers are currently polishing the visual-first experience.</p>
          </div>
        </div>
      </div>
    </main>

      <div className="absolute bottom-8 right-8 text-text-muted/10 pointer-events-none uppercase tracking-tighter font-black text-6xl select-none">
        DEAF MODE
      </div>
    </div>
  )
}
